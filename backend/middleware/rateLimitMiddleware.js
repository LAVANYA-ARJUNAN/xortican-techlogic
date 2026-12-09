import rateLimit from 'express-rate-limit';

export function createEnquiryRateLimiter() {
  return rateLimit({
    windowMs: 15 * 60 * 1000,
    max: 15,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
      error: 'Too many enquiries submitted from this IP. Please wait a few minutes before retrying.',
    },
  });
}
