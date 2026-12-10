import nodemailer from 'nodemailer';
import { getEnvConfig } from '../utils/env.js';

export const ENQUIRY_EMAIL_SUBJECT = 'New Website Enquiry – Xortican Techlogic';

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatSubmittedDateTime(dateInput) {
  const dt = dateInput ? new Date(dateInput) : new Date();
  return dt.toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });
}

export function buildEnquiryEmailHtml(enquiry) {
  const submittedAt = formatSubmittedDateTime(enquiry.createdAt);
  const rows = [
    ['Enquiry ID', enquiry.enquiryId],
    ['Customer Name', enquiry.name],
    ['Email', enquiry.email],
    ['Phone', enquiry.phone],
    ['Location', enquiry.location],
    ['Selected Service', enquiry.service],
    ['Subject', enquiry.subject],
    ['Submission Date & Time', submittedAt],
  ]
    .map(
      ([label, val]) => `
      <tr>
        <td style="padding:10px 14px;border-bottom:1px solid #E8ECF3;color:#667085;font-size:13px;font-weight:600;width:190px;vertical-align:top;">${escapeHtml(label)}</td>
        <td style="padding:10px 14px;border-bottom:1px solid #E8ECF3;color:#202B45;font-size:13px;line-height:1.5;">${escapeHtml(val)}</td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><title>${ENQUIRY_EMAIL_SUBJECT}</title></head>
<body style="margin:0;padding:24px;background:#F7F9FC;font-family:Inter,Arial,sans-serif;color:#202B45;">
  <div style="max-width:640px;margin:0 auto;background:#FFFFFF;border:1px solid #E8ECF3;border-radius:16px;overflow:hidden;">
    <div style="background:#202B45;padding:22px 24px;color:#FFFFFF;">
      <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#F28533;font-weight:700;">
        Xortican Techlogic · Customer Enquiry Alert
      </p>
      <h1 style="margin:6px 0 0;font-size:20px;line-height:1.35;color:#FFFFFF;">
        ${escapeHtml(enquiry.subject)}
      </h1>
    </div>
    <div style="padding:20px 24px;">
      <table style="width:100%;border-collapse:collapse;">
        ${rows}
      </table>
      <div style="margin-top:18px;padding:14px 16px;background:#F7F9FC;border:1px solid #E8ECF3;border-radius:12px;">
        <p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#0894CC;text-transform:uppercase;letter-spacing:0.06em;">
          Message / Project Brief
        </p>
        <p style="margin:0;font-size:14px;line-height:1.6;color:#202B45;white-space:pre-wrap;">${escapeHtml(enquiry.message)}</p>
      </div>
    </div>
    <div style="padding:14px 24px;background:#E6F5FB;font-size:12px;color:#0894CC;font-weight:600;">
      Status: ${escapeHtml(enquiry.status || 'New')} · Stored in Xortican Enquiry Database
    </div>
  </div>
</body>
</html>`;
}

export function buildEnquiryEmailText(enquiry) {
  const submittedAt = formatSubmittedDateTime(enquiry.createdAt);
  return [
    ENQUIRY_EMAIL_SUBJECT,
    `Enquiry ID: ${enquiry.enquiryId}`,
    `Customer Name: ${enquiry.name}`,
    `Email: ${enquiry.email}`,
    `Phone: ${enquiry.phone}`,
    `Location: ${enquiry.location}`,
    `Selected Service: ${enquiry.service}`,
    `Subject: ${enquiry.subject}`,
    `Submission Date & Time: ${submittedAt}`,
    '',
    'Message / Project Brief:',
    enquiry.message,
  ].join('\n');
}

export function hasValidSmtpConfig(config = getEnvConfig()) {
  return Boolean(
    config.smtpUser &&
      config.smtpPass &&
      !config.smtpPass.includes('your-gmail') &&
      !config.smtpUser.includes('your-sender') &&
      !config.smtpPass.includes('<')
  );
}

export function hasServerMailConfig(config = getEnvConfig()) {
  return Boolean(
    config.brevoApiKey ||
      config.resendApiKey ||
      config.emailWebhookUrl ||
      hasValidSmtpConfig(config)
  );
}

function parseFromHeader(fromRaw, fallbackEmail) {
  const trimmed = String(fromRaw || '').trim();
  const match = trimmed.match(/^(.*?)\s*<([^>]+)>$/);
  if (match) {
    return {
      name: match[1].replace(/^"|"$/g, '').trim() || 'Xortican Techlogic Enquiries',
      email: match[2].trim(),
    };
  }
  if (trimmed.includes('@')) {
    return { name: 'Xortican Techlogic Enquiries', email: trimmed };
  }
  return { name: 'Xortican Techlogic Enquiries', email: fallbackEmail };
}

async function sendViaBrevo(enquiry, config) {
  const receiver = config.receiverEmail || 'hr@xorticantechlogic.com';
  const sender = parseFromHeader(config.mailFrom, config.smtpUser || receiver);

  const res = await fetch('https://api.brevo.com/v3/smtp/email', {
    method: 'POST',
    headers: {
      'api-key': config.brevoApiKey,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      sender,
      to: [{ email: receiver }],
      replyTo: { email: enquiry.email, name: enquiry.name },
      subject: ENQUIRY_EMAIL_SUBJECT,
      htmlContent: buildEnquiryEmailHtml(enquiry),
      textContent: buildEnquiryEmailText(enquiry),
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Brevo API error (${res.status}).`);
  }
  return { messageId: data.messageId || 'brevo-sent', receiver };
}

async function sendViaResend(enquiry, config) {
  const receiver = config.receiverEmail || 'hr@xorticantechlogic.com';
  const fromAddress = config.mailFrom || 'Xortican Techlogic <onboarding@resend.dev>';

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      from: fromAddress,
      to: [receiver],
      reply_to: enquiry.email,
      subject: ENQUIRY_EMAIL_SUBJECT,
      html: buildEnquiryEmailHtml(enquiry),
      text: buildEnquiryEmailText(enquiry),
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error(data.message || `Resend API error (${res.status}).`);
  }
  return { messageId: data.id || 'resend-sent', receiver };
}

async function sendViaWebhook(enquiry, config) {
  const receiver = config.receiverEmail || 'hr@xorticantechlogic.com';
  const res = await fetch(config.emailWebhookUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      to: receiver,
      replyTo: enquiry.email,
      subject: ENQUIRY_EMAIL_SUBJECT,
      enquiryId: enquiry.enquiryId,
      name: enquiry.name,
      email: enquiry.email,
      phone: enquiry.phone,
      location: enquiry.location,
      service: enquiry.service,
      enquirySubject: enquiry.subject,
      message: enquiry.message,
      submittedAt: formatSubmittedDateTime(enquiry.createdAt),
      text: buildEnquiryEmailText(enquiry),
      html: buildEnquiryEmailHtml(enquiry),
    }),
  });

  const text = await res.text();
  let parsed;
  try {
    parsed = JSON.parse(text);
  } catch {
    parsed = null;
  }

  if (!res.ok || (parsed && parsed.ok === false)) {
    throw new Error(parsed?.error || `Email webhook error (${res.status}).`);
  }
  return { messageId: parsed?.messageId || 'webhook-sent', receiver };
}

export function createMailTransporter(config = getEnvConfig()) {
  if (!hasValidSmtpConfig(config)) {
    throw new Error('SMTP credentials (SMTP_USER and SMTP_PASS) are not configured.');
  }

  return nodemailer.createTransport({
    host: config.smtpHost,
    port: config.smtpPort,
    secure: typeof config.smtpSecure === 'boolean' ? config.smtpSecure : config.smtpPort === 465,
    connectionTimeout: 6000,
    greetingTimeout: 6000,
    socketTimeout: 8000,
    auth: {
      user: config.smtpUser,
      pass: config.smtpPass,
    },
  });
}

export async function sendEnquiryNotification(enquiry, config = getEnvConfig(), customTransporter = null) {
  const receiver = config.receiverEmail || 'hr@xorticantechlogic.com';

  if (!customTransporter) {
    if (config.brevoApiKey) {
      return sendViaBrevo(enquiry, config);
    }
    if (config.resendApiKey) {
      return sendViaResend(enquiry, config);
    }
    if (config.emailWebhookUrl) {
      return sendViaWebhook(enquiry, config);
    }
  }

  const transporter = customTransporter || createMailTransporter(config);
  const fromAddress =
    config.mailFrom || `"Xortican Techlogic Enquiries" <${config.smtpUser || receiver}>`;

  const info = await transporter.sendMail({
    from: fromAddress,
    to: receiver,
    replyTo: enquiry.email,
    subject: ENQUIRY_EMAIL_SUBJECT,
    text: buildEnquiryEmailText(enquiry),
    html: buildEnquiryEmailHtml(enquiry),
  });

  return {
    messageId: info.messageId,
    receiver,
  };
}
