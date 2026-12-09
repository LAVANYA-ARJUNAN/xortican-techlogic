export function getEnvConfig(env = process.env) {
  const frontendUrls = String(env.FRONTEND_URL || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  return {
    port: Number(env.PORT) || 5000,
    nodeEnv: env.NODE_ENV || 'development',
    isProduction: env.NODE_ENV === 'production',
    mongoUri: (env.MONGODB_URI || '').trim(),
    allowedOrigins: frontendUrls,
    smtpHost: (env.SMTP_HOST || 'smtp.gmail.com').trim(),
    smtpPort: Number(env.SMTP_PORT) || 465,
    smtpUser: (env.SMTP_USER || '').trim(),
    smtpPass: env.SMTP_PASS || '',
    receiverEmail: (env.RECEIVER_EMAIL || 'hr@xorticantechlogic.com').trim(),
  };
}

export function validateStartupEnv(config) {
  const warnings = [];
  if (!config.mongoUri || config.mongoUri.includes('<db_password>')) {
    warnings.push('MONGODB_URI is missing or still contains <db_password> placeholder.');
  }
  const hasSmtp = Boolean(
    config.smtpUser &&
      config.smtpPass &&
      !config.smtpPass.includes('your-gmail') &&
      !config.smtpUser.includes('your-sender') &&
      !config.smtpPass.includes('<')
  );
  if (!hasSmtp) {
    warnings.push(
      'SMTP_USER/SMTP_PASS not set in backend/.env; MongoDB saves enquiries cleanly while email relies on frontend VITE_WEB3FORMS_ACCESS_KEY.'
    );
  }
  return warnings;
}
