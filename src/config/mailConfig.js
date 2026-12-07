import emailjs from '@emailjs/browser';

// Temporary test recipient; switch back to 'contact@xorticantechlogic.com' after verification.
export const FORM_RECIPIENT_EMAIL = 'lavanyaarjunan4@gmail.com';

const EMAILJS_SERVICE_ID = 'service_l6sb5jz';
const EMAILJS_TEMPLATE_ID = 'template_1oeskdb';
const EMAILJS_PUBLIC_KEY = 'fNYrh70Ytc4wpQcHS';

// Optional Web3Forms key (set VITE_WEB3FORMS_KEY in .env / Vercel if using Web3Forms)
const WEB3FORMS_ACCESS_KEY = import.meta.env.VITE_WEB3FORMS_KEY || '';

/**
 * Builds a pre-filled mailto: fallback URL if browser mail delivery is unavailable.
 */
export function buildMailtoFallbackUrl({ title, message }) {
  const subject = encodeURIComponent(title || 'Project Enquiry');
  const body = encodeURIComponent(message || '');
  return `mailto:${FORM_RECIPIENT_EMAIL}?subject=${subject}&body=${body}`;
}

/**
 * Sends form submissions using Web3Forms (if configured) or EmailJS.
 */
export async function sendFormEmail({ title, name, email, message }) {
  const recipient = FORM_RECIPIENT_EMAIL;

  if (WEB3FORMS_ACCESS_KEY) {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject: title,
        from_name: name,
        replyto: email,
        name,
        email,
        message,
      }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.success) {
      throw new Error(
        data.message || `Could not send mail right now. Please email ${recipient} directly.`
      );
    }
    return { ok: true, provider: 'web3forms' };
  }

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      {
        title,
        name,
        email,
        to_email: recipient,
        message,
      },
      EMAILJS_PUBLIC_KEY
    );
    return { ok: true, provider: 'emailjs' };
  } catch (err) {
    const detail = err?.text || err?.message || '';
    if (detail.toLowerCase().includes('invalid grant')) {
      throw new Error(
        `Email service Gmail connection expired. Reconnect Gmail in EmailJS (${EMAILJS_SERVICE_ID}) or add VITE_WEB3FORMS_KEY.`,
        { cause: err }
      );
    }
    throw new Error(
      `Could not send message right now. Please try again or email ${recipient} directly.`,
      { cause: err }
    );
  }
}
