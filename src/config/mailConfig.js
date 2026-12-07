// Temporary test recipient displayed in fallback prompts; switch to 'contact@xorticantechlogic.com' after verification.
export const FORM_RECIPIENT_EMAIL = 'lavanyaarjunan4@gmail.com';

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();

const submittedFingerprints = new Set();

/**
 * Builds a pre-filled mailto: fallback URL if browser mail delivery is unavailable.
 */
export function buildMailtoFallbackUrl({ title, message }) {
  const subject = encodeURIComponent(title || 'Project Enquiry');
  const body = encodeURIComponent(message || '');
  return `mailto:${FORM_RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
}

/**
 * Submits form fields directly to the official Web3Forms API endpoint.
 */
export async function sendFormEmail({
  title,
  name,
  email,
  phone = '',
  location = '',
  service = '',
  message,
  botcheck = '',
}) {
  if (botcheck) {
    throw new Error('Submission rejected.');
  }

  if (!WEB3FORMS_ACCESS_KEY) {
    console.error('Missing VITE_WEB3FORMS_ACCESS_KEY environment configuration.');
    throw new Error(
      `Mail form is not configured yet. Please email ${FORM_RECIPIENT_EMAIL} or use "Open in Email App".`
    );
  }

  const fingerprint = [
    email.trim().toLowerCase(),
    (service || title || '').trim().toLowerCase(),
    message.trim().toLowerCase(),
  ].join('::');

  if (submittedFingerprints.has(fingerprint)) {
    throw new Error('This enquiry has already been submitted. Please avoid duplicate submissions.');
  }

  const res = await fetch(WEB3FORMS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify({
      access_key: WEB3FORMS_ACCESS_KEY,
      subject: title,
      from_name: 'Xortican Technologies Website',
      replyto: email,
      name,
      email,
      ...(phone ? { phone } : {}),
      ...(location ? { company_city: location } : {}),
      ...(service ? { service_needed: service } : {}),
      message,
      botcheck: false,
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.success) {
    throw new Error(
      data.message || `Could not send message right now. Please email ${FORM_RECIPIENT_EMAIL} directly.`
    );
  }

  submittedFingerprints.add(fingerprint);
  return { ok: true, provider: 'web3forms' };
}
