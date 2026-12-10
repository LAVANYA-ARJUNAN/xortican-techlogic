import { body, validationResult } from 'express-validator';
import Enquiry from '../models/Enquiry.js';
import { hasServerMailConfig, sendEnquiryNotification } from '../config/mail.js';
import { getEnvConfig } from '../utils/env.js';
import {
  computeSubmissionHash,
  getRequestIp,
  isValidPhoneNumber,
  sanitizePlainText,
} from '../utils/enquiryHelpers.js';

const DUPLICATE_WINDOW_MS = 5 * 60 * 1000;

export const enquiryValidationRules = [
  body('botcheck').optional({ values: 'falsy' }).custom((val) => {
    if (String(val || '').trim()) {
      throw new Error('Invalid submission.');
    }
    return true;
  }),
  body('name')
    .customSanitizer((val) => sanitizePlainText(val, 120))
    .isLength({ min: 2, max: 120 })
    .withMessage('Full Name is required (at least 2 characters).'),
  body('email')
    .trim()
    .isEmail()
    .withMessage('Please enter a valid Email Address.')
    .normalizeEmail(),
  body('phone')
    .customSanitizer((val) => sanitizePlainText(val, 24))
    .custom((val) => {
      if (!isValidPhoneNumber(val)) {
        throw new Error('Please enter a valid Phone Number (7 to 15 digits).');
      }
      return true;
    }),
  body('location')
    .customSanitizer((val) => sanitizePlainText(val, 150))
    .isLength({ min: 2, max: 150 })
    .withMessage('Location / City is required.'),
  body('service')
    .customSanitizer((val) => sanitizePlainText(val, 160))
    .isLength({ min: 2, max: 160 })
    .withMessage('Please select the service you are interested in.'),
  body('subject')
    .customSanitizer((val) => sanitizePlainText(val, 180))
    .isLength({ min: 2, max: 180 })
    .withMessage('Subject is required.'),
  body('message')
    .customSanitizer((val) => sanitizePlainText(val, 4000))
    .isLength({ min: 10, max: 4000 })
    .withMessage('Please enter a Project Brief of at least 10 characters.'),
  body('source')
    .optional()
    .isIn(['contact-page', 'quick-modal', 'website'])
    .withMessage('Invalid enquiry source.'),
];

export async function createEnquiry(req, res, next) {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      const fieldErrors = {};
      for (const issue of errors.array({ onlyFirstError: true })) {
        fieldErrors[issue.path] = issue.msg;
      }
      return res.status(400).json({
        error: Object.values(fieldErrors)[0] || 'Please check your enquiry fields.',
        fieldErrors,
      });
    }

    const payload = {
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      location: req.body.location,
      service: req.body.service,
      subject: req.body.subject,
      message: req.body.message,
      source: req.body.source || 'website',
    };

    const submissionHash = computeSubmissionHash(payload);
    const duplicateCutoff = new Date(Date.now() - DUPLICATE_WINDOW_MS);

    const recentDuplicate = await Enquiry.findOne({
      submissionHash,
      createdAt: { $gte: duplicateCutoff },
    })
      .select('enquiryId createdAt')
      .lean();

    if (recentDuplicate) {
      return res.status(409).json({
        error: `This enquiry was already submitted recently (Reference: ${recentDuplicate.enquiryId}).`,
      });
    }

    const savedEnquiry = await Enquiry.create({
      ...payload,
      status: 'New',
      emailStatus: 'pending',
      submissionHash,
      clientIp: getRequestIp(req),
    });

    const overrideSender = req.app?.locals?.sendEnquiryNotification;
    const config = getEnvConfig();

    let emailStatus = 'pending';
    let emailError = null;
    let emailSentAt = null;
    let deliveryMode = 'client-web3forms';

    if (overrideSender || hasServerMailConfig(config)) {
      const mailSender = overrideSender || sendEnquiryNotification;
      deliveryMode = 'server-mail';
      try {
        await mailSender(savedEnquiry, config);
        emailStatus = 'sent';
        emailSentAt = new Date();
      } catch (mailErr) {
        emailStatus = 'failed';
        emailError = sanitizePlainText(mailErr.message || 'Email notification failed.', 450);
      }

      savedEnquiry.emailStatus = emailStatus;
      savedEnquiry.emailError = emailError;
      savedEnquiry.emailSentAt = emailSentAt;
      await savedEnquiry.save();
    }

    return res.status(201).json({
      success: true,
      deliveryMode,
      message:
        emailStatus === 'sent'
          ? 'Your enquiry has been saved and emailed to our team.'
          : emailStatus === 'pending'
          ? 'Your enquiry has been saved permanently. Completing email notification...'
          : 'Your enquiry has been saved permanently. Email delivery failed on the server.',
      enquiry: {
        enquiryId: savedEnquiry.enquiryId,
        status: savedEnquiry.status,
        emailStatus: savedEnquiry.emailStatus,
        createdAt: savedEnquiry.createdAt,
      },
    });
  } catch (err) {
    return next(err);
  }
}

export async function updatePendingEmailStatus(req, res, next) {
  try {
    const enquiryId = sanitizePlainText(req.params.id || '', 40);
    const emailStatus = req.body?.emailStatus;
    const emailError = sanitizePlainText(req.body?.emailError || '', 450) || null;

    if (!enquiryId || !['sent', 'failed'].includes(emailStatus)) {
      return res.status(400).json({ error: 'Valid enquiryId and emailStatus (sent or failed) required.' });
    }

    const updated = await Enquiry.findOneAndUpdate(
      { enquiryId, emailStatus: { $in: ['pending', 'failed'] } },
      {
        emailStatus,
        emailError: emailStatus === 'sent' ? null : emailError,
        emailSentAt: emailStatus === 'sent' ? new Date() : null,
      },
      { returnDocument: 'after' }
    ).lean();

    if (!updated) {
      return res.status(404).json({ error: 'Pending enquiry record not found.' });
    }

    return res.status(200).json({
      success: true,
      enquiry: {
        enquiryId: updated.enquiryId,
        status: updated.status,
        emailStatus: updated.emailStatus,
      },
    });
  } catch (err) {
    return next(err);
  }
}
