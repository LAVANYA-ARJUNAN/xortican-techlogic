import crypto from 'node:crypto';
import {
  checkRateLimit,
  getClientIp,
  getEnvConfig,
  getMissingEnvKeys,
  readJsonBody,
  sanitizeFileName,
  sendJson,
  validateResumeMetadata,
} from './_lib/careerConfig.js';

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return sendJson(res, 405, { error: 'Method not allowed.' }, { Allow: 'POST' });
  }

  const config = getEnvConfig();
  const missing = getMissingEnvKeys(config);
  if (missing.length > 0) {
    return sendJson(res, 503, {
      error: `Career application storage is not configured (${missing.join(', ')}).`,
    });
  }

  const ip = getClientIp(req);
  const rate = checkRateLimit(`upload:${ip}`, 10, 15 * 60 * 1000);
  if (!rate.allowed) {
    return sendJson(
      res,
      429,
      { error: 'Too many upload requests. Please wait a few minutes before retrying.' },
      { 'Retry-After': String(rate.retryAfterSeconds) }
    );
  }

  let body;
  try {
    body = await readJsonBody(req);
  } catch {
    return sendJson(res, 400, { error: 'Invalid JSON request payload.' });
  }

  const check = validateResumeMetadata({
    fileName: body.fileName,
    mimeType: body.mimeType,
    fileSize: body.fileSize,
  });

  if (!check.valid) {
    return sendJson(res, 400, { error: check.error });
  }

  const monthFolder = new Date().toISOString().slice(0, 7);
  const objectPath = `resumes/${monthFolder}/${crypto.randomUUID()}-${sanitizeFileName(check.safeName)}.${check.ext}`;

  try {
    const signEndpoint = `${config.supabaseUrl}/storage/v1/object/upload/sign/${encodeURIComponent(config.resumeBucket)}/${objectPath}`;
    const storageRes = await fetch(signEndpoint, {
      method: 'POST',
      headers: {
        apikey: config.supabaseServiceKey,
        Authorization: `Bearer ${config.supabaseServiceKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({}),
    });

    if (!storageRes.ok) {
      const errText = await storageRes.text();
      console.error('Supabase signed upload creation failed:', storageRes.status, errText);
      return sendJson(res, 502, { error: 'Unable to initialize secure resume upload.' });
    }

    const storageData = await storageRes.json();
    const rawSignedPath = storageData.url || '';
    const signedUploadUrl = rawSignedPath.startsWith('http')
      ? rawSignedPath
      : `${config.supabaseUrl}/storage/v1${rawSignedPath.startsWith('/') ? '' : '/'}${rawSignedPath}`;

    return sendJson(res, 200, {
      uploadUrl: signedUploadUrl,
      resumeStorageRef: objectPath,
      canonicalMime: check.canonicalMime,
    });
  } catch (err) {
    console.error('Upload URL generation error:', err);
    return sendJson(res, 500, { error: 'Unexpected error preparing resume upload.' });
  }
}
