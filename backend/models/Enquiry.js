import crypto from 'node:crypto';
import mongoose from 'mongoose';

export const ENQUIRY_STATUSES = ['New', 'Contacted', 'In Progress', 'Completed'];
export const EMAIL_STATUSES = ['pending', 'sent', 'failed'];

function generateEnquiryCode() {
  const now = new Date();
  const datePart = `${now.getUTCFullYear()}${String(now.getUTCMonth() + 1).padStart(2, '0')}${String(
    now.getUTCDate()
  ).padStart(2, '0')}`;
  const randomPart = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `XRT-${datePart}-${randomPart}`;
}

const enquirySchema = new mongoose.Schema(
  {
    enquiryId: {
      type: String,
      required: true,
      unique: true,
      index: true,
      default: generateEnquiryCode,
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
      index: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 25,
    },
    location: {
      type: String,
      required: true,
      trim: true,
      maxlength: 150,
    },
    service: {
      type: String,
      required: true,
      trim: true,
      maxlength: 160,
      index: true,
    },
    subject: {
      type: String,
      required: true,
      trim: true,
      maxlength: 180,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 4000,
    },
    status: {
      type: String,
      enum: ENQUIRY_STATUSES,
      default: 'New',
      index: true,
    },
    emailStatus: {
      type: String,
      enum: EMAIL_STATUSES,
      default: 'pending',
      index: true,
    },
    emailError: {
      type: String,
      default: null,
      maxlength: 500,
    },
    emailSentAt: {
      type: Date,
      default: null,
    },
    source: {
      type: String,
      enum: ['contact-page', 'quick-modal', 'website'],
      default: 'website',
    },
    submissionHash: {
      type: String,
      required: true,
      index: true,
    },
    clientIp: {
      type: String,
      default: 'unknown',
    },
  },
  {
    timestamps: true,
  }
);

enquirySchema.index({ createdAt: -1 });
enquirySchema.index({ status: 1, createdAt: -1 });

const Enquiry = mongoose.models.Enquiry || mongoose.model('Enquiry', enquirySchema);

export default Enquiry;
