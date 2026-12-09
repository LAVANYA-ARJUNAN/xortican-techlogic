import { getEnvConfig } from '../utils/env.js';

export function notFoundHandler(req, res) {
  res.status(404).json({
    error: `Route not found: ${req.method} ${req.originalUrl}`,
  });
}

// eslint-disable-next-line no-unused-vars
export function errorHandler(err, req, res, next) {
  const { isProduction } = getEnvConfig();
  const statusCode = err.statusCode || err.status || 500;

  if (err.message?.startsWith('CORS blocked')) {
    return res.status(403).json({ error: 'Origin not allowed by CORS policy.' });
  }

  if (err instanceof SyntaxError && err.status === 400 && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON request payload.' });
  }

  if (!isProduction) {
    console.error(`[API Error ${statusCode}]:`, err.message);
  }

  const publicMessage =
    statusCode >= 500 && isProduction
      ? 'An unexpected server error occurred. Please try again later.'
      : err.message || 'Server error occurred.';

  return res.status(statusCode).json({ error: publicMessage });
}
