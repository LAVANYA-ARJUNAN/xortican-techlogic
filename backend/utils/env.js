export function getEnvConfig(env = process.env) {
  const frontendUrls = String(env.FRONTEND_URL || 'http://localhost:5173')
    .split(',')
    .map((origin) => origin.trim().replace(/\/+$/, ''))
    .filter(Boolean);

  const hasExplicitSecure =
    env.SMTP_SECURE !== undefined && String(env.SMTP_SECURE).trim() !== '';
  const explicitSecure = String(env.SMTP_SECURE || '').trim().toLowerCase() === 'true';
  const rawPort = String(env.SMTP_PORT || '').trim();
  const smtpPort = Number(rawPort) || (hasExplicitSecure ? (explicitSecure ? 465 : 587) : 465);
  const smtpSecure = hasExplicitSecure ? explicitSecure : smtpPort === 465;

  return {
    port: Number(env.PORT) || 5000,
    nodeEnv: env.NODE_ENV || 'development',
    isProduction: env.NODE_ENV === 'production',
    mongoUri: (env.MONGODB_URI || '').trim(),
    allowedOrigins: frontendUrls,
    brevoApiKey: (env.BREVO_API_KEY || '').trim(),
    resendApiKey: (env.RESEND_API_KEY || '').trim(),
    emailWebhookUrl: (env.EMAIL_WEBHOOK_URL || '').trim(),
    smtpHost: (env.SMTP_HOST || 'smtp.gmail.com').trim(),
    smtpPort,
    smtpSecure,
    smtpUser: (env.SMTP_USER || '').trim(),
    smtpPass: env.SMTP_PASS || '',
    mailFrom: String(env.MAIL_FROM || '').trim(),
    receiverEmail: (env.RECEIVER_EMAIL || 'hr@xorticantechlogic.com').trim(),
  };
}

export function validateStartupEnv(config) {
  const warnings = [];
  if (!config.mongoUri || config.mongoUri.includes('<db_password>')) {
    warnings.push('MONGODB_URI is missing or still contains <db_password> placeholder.');
  }
  const hasHttpsMailer = Boolean(config.brevoApiKey || config.resendApiKey || config.emailWebhookUrl);
  const hasSmtp = Boolean(
    config.smtpUser &&
      config.smtpPass &&
      !config.smtpPass.includes('your-gmail') &&
      !config.smtpUser.includes('your-sender') &&
      !config.smtpPass.includes('<')
  );
  if (!hasHttpsMailer && !hasSmtp) {
    warnings.push(
      'No server email provider set; configure BREVO_API_KEY / RESEND_API_KEY (recommended on Render free tier) or SMTP_USER/SMTP_PASS.'
    );
  }
  return warnings;
}
