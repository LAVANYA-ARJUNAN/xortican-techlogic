import {
  buildCandidateAckEmailPayload,
  buildCompanyEmailPayload,
  checkRateLimit,
  getClientIp,
  getEnvConfig,
  getFileExtension,
  getMissingEnvKeys,
  MAX_RESUME_BYTES,
  readJsonBody,
  sendJson,
  signResumeToken,
  validateApplicationPayload,
  verifyMagicBytes,
} from './_lib/careerConfig.js';

async function verifyUploadedResumeObject(config, storageRef, ext) {
  const objectUrl = `${config.supabaseUrl}/storage/v1/object/${encodeURIComponent(config.resumeBucket)}/${storageRef}`;
  const response = await fetch(objectUrl, {
    method: 'GET',
    headers: {
      apikey: config.supabaseServiceKey,
      Authorization: `Bearer ${config.supabaseServiceKey}`,
      Range: 'bytes=0-15',
    },
  });

  if (!response.ok) {
    return { ok: false, error: 'Uploaded resume file was not found in secure storage.' };
  }

  const contentRange = response.headers.get('content-range');
  const contentLength = Number(response.headers.get('content-length') || 0);
  let totalBytes = contentLength;
  if (contentRange && /\/(\d+)$/.test(contentRange)) {
    totalBytes = Number(contentRange.match(/\/(\d+)$/)[1]);
  }

  if (totalBytes <= 0 || totalBytes > MAX_RESUME_BYTES) {
    return { ok: false, error: 'Uploaded resume file exceeds the 5 MB limit or is empty.' };
  }

  const headerBytes = Buffer.from(await response.arrayBuffer());
  if (!verifyMagicBytes(headerBytes, ext)) {
    return {
      ok: false,
      error: 'Uploaded resume content does not match a valid PDF, DOC, or DOCX file.',
    };
  }

  return { ok: true, actualSize: totalBytes };
}

async function checkRecentDuplicate(config, email, jobRole) {
  const sinceIso = new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString();
  const queryUrl = new URL(`${config.supabaseUrl}/rest/v1/candidate_applications`);
  queryUrl.searchParams.set('select', 'id');
  queryUrl.searchParams.set('email', `eq.${email}`);
  queryUrl.searchParams.set('job_role', `eq.${jobRole}`);
  queryUrl.searchParams.set('application_date', `gte.${sinceIso}`);
  queryUrl.searchParams.set('limit', '1');

  const res = await fetch(queryUrl, {
    headers: {
      apikey: config.supabaseServiceKey,
      Authorization: `Bearer ${config.supabaseServiceKey}`,
    },
  });

  if (!res.ok) return false;
  const rows = await res.json();
  return Array.isArray(rows) && rows.length > 0;
}

async function insertApplication(config, record, clientIp) {
  const res = await fetch(`${config.supabaseUrl}/rest/v1/candidate_applications`, {
    method: 'POST',
    headers: {
      apikey: config.supabaseServiceKey,
      Authorization: `Bearer ${config.supabaseServiceKey}`,
      'Content-Type': 'application/json',
      Prefer: 'return=representation',
    },
    body: JSON.stringify({ ...record, client_ip: clientIp }),
  });

  if (!res.ok) {
    const errBody = await res.text();
    throw new Error(`Database insert failed (${res.status}): ${errBody}`);
  }

  const rows = await res.json();
  return rows[0];
}

async function sendResendEmail(config, { to, replyTo, subject, html, text }) {
  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${config.resendApiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      from: config.resendFromEmail,
      to: Array.isArray(to) ? to : [to],
      ...(replyTo ? { reply_to: replyTo } : {}),
      subject,
      html,
      text,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Resend email failed (${res.status}): ${errText}`);
  }
  return res.json();
}

export async function processCareerSubmission({ body, clientIp, config }) {
  const rate = checkRateLimit(`submit:${clientIp}`, 6, 15 * 60 * 1000);
  if (!rate.allowed) {
    return {
      status: 429,
      headers: { 'Retry-After': String(rate.retryAfterSeconds) },
      body: { error: 'Too many submissions. Please wait a few minutes and try again.' },
    };
  }

  const validation = validateApplicationPayload(body);
  if (!validation.valid) {
    return {
      status: 400,
      body: {
        error: validation.isSpam
          ? 'Submission rejected.'
          : 'Please review the highlighted fields and try again.',
        fieldErrors: validation.errors,
      },
    };
  }

  const missing = getMissingEnvKeys(config);
  if (missing.length > 0) {
    return {
      status: 503,
      body: {
        error: `Career database/storage is not configured (${missing.join(', ')}).`,
      },
    };
  }

  const { record } = validation;
  const ext = getFileExtension(record.resume_file_name);

  const fileCheck = await verifyUploadedResumeObject(config, record.resume_storage_ref, ext);
  if (!fileCheck.ok) {
    return {
      status: 400,
      body: { error: fileCheck.error, fieldErrors: { resumeFile: fileCheck.error } },
    };
  }
  record.resume_file_size = fileCheck.actualSize;

  const isDuplicate = await checkRecentDuplicate(config, record.email, record.job_role);
  if (isDuplicate) {
    return {
      status: 409,
      body: {
        error: `An application from ${record.email} for "${record.job_role}" was already submitted within the last 24 hours.`,
      },
    };
  }

  // Save to PostgreSQL BEFORE triggering transactional emails
  const savedRow = await insertApplication(config, record, clientIp);
  const applicationId = savedRow.id;

  const { exp, sig } = signResumeToken(applicationId, config.resumeSignSecret);
  const secureResumeUrl = `${config.appBaseUrl}/api/career-resume?id=${encodeURIComponent(applicationId)}&exp=${exp}&sig=${sig}`;

  let emailDelivered = false;
  if (config.resendApiKey) {
    try {
      const companyMail = buildCompanyEmailPayload({ record, applicationId, secureResumeUrl });
      const candidateMail = buildCandidateAckEmailPayload({ record });

      await Promise.all([
        sendResendEmail(config, {
          to: config.recruitmentEmail,
          replyTo: record.email,
          ...companyMail,
        }),
        sendResendEmail(config, {
          to: record.email,
          ...candidateMail,
        }),
      ]);
      emailDelivered = true;
    } catch (emailErr) {
      // Log email error cleanly without rolling back or deleting the saved DB record
      console.error('Career notification email error (application saved):', emailErr);
    }
  } else {
    console.warn('RESEND_API_KEY missing: application saved without email dispatch.');
  }

  return {
    status: 201,
    body: {
      success: true,
      applicationId,
      applicationStatus: savedRow.application_status || 'New',
      emailDelivered,
    },
  };
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed.' }, { Allow: 'POST' });
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON request payload.' });
  }

  try {
    const result = await processCareerSubmission({
      body,
      clientIp: getClientIp(req),
      config: getEnvConfig(),
    });
    return sendJson(res, result.status, result.body, result.headers);
  } catch (err) {
    console.error('Career submission error:', err);
    return sendJson(res, 500, {
      error: 'Unable to submit your application right now. Please try again shortly.',
    });
  }
}
