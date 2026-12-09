import crypto from 'node:crypto';

export function sanitizePlainText(value, maxLength = 300) {
  if (typeof value !== 'string') return '';
  return Array.from(value)
    .filter((ch) => {
      const code = ch.codePointAt(0);
      if (code === 9 || code === 10 || code === 13) return true;
      return !(code < 32 || code === 127);
    })
    .join('')
    .replace(/\r\n/g, '\n')
    .trim()
    .slice(0, maxLength);
}

export function isValidPhoneNumber(value) {
  const cleaned = String(value || '').trim();
  if (!/^[+\d\s\-()]{7,24}$/.test(cleaned)) return false;
  const digits = cleaned.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function computeSubmissionHash({ email, service, subject, message }) {
  const canonical = [
    String(email || '').trim().toLowerCase(),
    String(service || '').trim().toLowerCase(),
    String(subject || '').trim().toLowerCase(),
    String(message || '').trim().toLowerCase(),
  ].join('|');
  return crypto.createHash('sha256').update(canonical).digest('hex');
}

export function getRequestIp(req) {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || req.socket?.remoteAddress || 'unknown';
}
