export const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/+$/, '');
const WEB3FORMS_ACCESS_KEY = (import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '').trim();
const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;
const DUPLICATE_COOLDOWN_MS = 45 * 1000;
const recentSubmissionTimestamps = new Map();

export function cleanField(value) {
  return String(value ?? '').replace(/\s+/g, ' ').trim();
}

export function validateWebsiteEnquiry(raw = {}) {
  const normalized = {
    name: cleanField(raw.name),
    email: cleanField(raw.email).toLowerCase(),
    phone: cleanField(raw.phone),
    location: cleanField(raw.location),
    service: cleanField(raw.service),
    subject: cleanField(raw.subject),
    message: String(raw.message ?? '').trim(),
    source: raw.source || 'website',
    botcheck: cleanField(raw.botcheck),
  };

  const fieldErrors = {};

  if (!normalized.name || normalized.name.length < 2) {
    fieldErrors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!normalized.email || !EMAIL_REGEX.test(normalized.email)) {
    fieldErrors.email = 'Please enter a valid email address.';
  }
  const phoneDigits = normalized.phone.replace(/\D/g, '');
  if (!normalized.phone || phoneDigits.length < 7 || phoneDigits.length > 15) {
    fieldErrors.phone = 'Please enter a valid phone number (7 to 15 digits).';
  }
  if (!normalized.location || normalized.location.length < 2) {
    fieldErrors.location = 'Please enter your location or city.';
  }
  if (!normalized.service) {
    fieldErrors.service = 'Please select the service you are interested in.';
  }
  if (!normalized.subject || normalized.subject.length < 2) {
    fieldErrors.subject = 'Please enter an enquiry subject.';
  }
  if (!normalized.message || normalized.message.length < 10) {
    fieldErrors.message = 'Please enter a project brief of at least 10 characters.';
  }

  return {
    valid: Object.keys(fieldErrors).length === 0,
    fieldErrors,
    normalized,
  };
}

async function deliverBrowserWeb3FormsEmail({ normalized, enquiry }) {
  if (!WEB3FORMS_ACCESS_KEY) {
    return { delivered: false, error: 'VITE_WEB3FORMS_ACCESS_KEY is not configured.' };
  }

  const submittedAt = new Date(enquiry?.createdAt || Date.now()).toLocaleString('en-IN', {
    timeZone: 'Asia/Kolkata',
    dateStyle: 'medium',
    timeStyle: 'short',
  });

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: 'New Website Enquiry – Xortican Techlogic',
        from_name: 'Xortican Techlogic Enquiries',
        replyto: normalized.email,
        'Enquiry ID': enquiry?.enquiryId || 'Pending',
        'Customer Name': normalized.name,
        'Customer Email': normalized.email,
        Phone: normalized.phone,
        Location: normalized.location,
        'Selected Service': normalized.service,
        Subject: normalized.subject,
        'Submission Date & Time': submittedAt,
        message: normalized.message,
        botcheck: false,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data?.success) {
      return {
        delivered: false,
        error: data?.message || `Web3Forms rejected request (${res.status}).`,
      };
    }

    return { delivered: true, error: null };
  } catch (err) {
    return { delivered: false, error: err?.message || 'Web3Forms network error.' };
  }
}

async function reportEmailStatus(enquiryId, emailStatus, emailError) {
  if (!enquiryId) return;
  try {
    await fetch(`${API_BASE_URL}/api/enquiries/${encodeURIComponent(enquiryId)}/email-status`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ emailStatus, emailError }),
    });
  } catch {
    // Non-fatal; enquiry record is already preserved in MongoDB
  }
}

export async function submitWebsiteEnquiry(rawPayload) {
  const { valid, fieldErrors, normalized } = validateWebsiteEnquiry(rawPayload);
  if (!valid) {
    const err = new Error(Object.values(fieldErrors)[0] || 'Please fill in all required fields.');
    err.status = 400;
    err.fieldErrors = fieldErrors;
    throw err;
  }

  const fingerprint = [
    normalized.email,
    normalized.service.toLowerCase(),
    normalized.subject.toLowerCase(),
    normalized.message.toLowerCase(),
  ].join('|');

  const lastSubmittedAt = recentSubmissionTimestamps.get(fingerprint);
  if (lastSubmittedAt && Date.now() - lastSubmittedAt < DUPLICATE_COOLDOWN_MS) {
    const err = new Error('This enquiry was just submitted. Please wait before submitting again.');
    err.status = 409;
    throw err;
  }

  let response;
  try {
    response = await fetch(`${API_BASE_URL}/api/enquiries`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify(normalized),
    });
  } catch (networkErr) {
    const error = new Error(
      'Unable to reach the enquiry server right now. Please verify the backend is running or try again shortly.',
      { cause: networkErr }
    );
    error.status = 0;
    throw error;
  }

  let data;
  try {
    data = await response.json();
  } catch {
    data = null;
  }

  if (!response.ok) {
    const error = new Error(data?.error || `Request failed (${response.status}).`);
    error.status = response.status;
    error.fieldErrors = data?.fieldErrors || null;
    error.data = data;
    throw error;
  }

  if (data?.deliveryMode === 'client-web3forms' && data?.enquiry?.emailStatus === 'pending') {
    if (WEB3FORMS_ACCESS_KEY) {
      const mailOutcome = await deliverBrowserWeb3FormsEmail({
        normalized,
        enquiry: data.enquiry,
      });
      const finalStatus = mailOutcome.delivered ? 'sent' : 'failed';
      await reportEmailStatus(data.enquiry.enquiryId, finalStatus, mailOutcome.error);
      data.enquiry.emailStatus = finalStatus;
    }
  }

  recentSubmissionTimestamps.set(fingerprint, Date.now());
  return data;
}
