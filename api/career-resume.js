import {
  getEnvConfig,
  getMissingEnvKeys,
  sendJson,
  verifyResumeToken,
} from './_lib/careerConfig.js';

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    return sendJson(res, 405, { error: 'Method not allowed.' }, { Allow: 'GET' });
  }

  const config = getEnvConfig();
  const missing = getMissingEnvKeys(config);
  if (missing.length > 0) {
    return sendJson(res, 503, { error: 'Resume storage service is not configured.' });
  }

  const url = new URL(req.url, config.appBaseUrl);
  const applicationId = url.searchParams.get('id') || '';
  const exp = url.searchParams.get('exp') || '';
  const sig = url.searchParams.get('sig') || '';

  if (!verifyResumeToken(applicationId, exp, sig, config.resumeSignSecret)) {
    return sendJson(res, 403, { error: 'Invalid or expired resume access link.' });
  }

  try {
    const lookupUrl = new URL(`${config.supabaseUrl}/rest/v1/candidate_applications`);
    lookupUrl.searchParams.set('select', 'resume_storage_ref,resume_file_name');
    lookupUrl.searchParams.set('id', `eq.${applicationId}`);
    lookupUrl.searchParams.set('limit', '1');

    const dbRes = await fetch(lookupUrl, {
      headers: {
        apikey: config.supabaseServiceKey,
        Authorization: `Bearer ${config.supabaseServiceKey}`,
      },
    });

    if (!dbRes.ok) {
      return sendJson(res, 502, { error: 'Unable to look up candidate resume.' });
    }

    const rows = await dbRes.json();
    const row = rows[0];
    if (!row?.resume_storage_ref) {
      return sendJson(res, 404, { error: 'Candidate resume not found.' });
    }

    const signUrl = `${config.supabaseUrl}/storage/v1/object/sign/${encodeURIComponent(config.resumeBucket)}/${row.resume_storage_ref}`;
    const signRes = await fetch(signUrl, {
      method: 'POST',
      headers: {
        apikey: config.supabaseServiceKey,
        Authorization: `Bearer ${config.supabaseServiceKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        expiresIn: 60,
        download: row.resume_file_name || true,
      }),
    });

    if (!signRes.ok) {
      return sendJson(res, 502, { error: 'Unable to generate temporary download URL.' });
    }

    const signData = await signRes.json();
    const signedPath = signData.signedURL || signData.signedUrl || '';
    if (!signedPath) {
      return sendJson(res, 502, { error: 'Missing signed resume URL from storage.' });
    }

    const finalDownloadUrl = signedPath.startsWith('http')
      ? signedPath
      : `${config.supabaseUrl}/storage/v1${signedPath.startsWith('/') ? '' : '/'}${signedPath}`;

    res.statusCode = 302;
    res.setHeader('Cache-Control', 'private, no-store');
    res.setHeader('Location', finalDownloadUrl);
    return res.end();
  } catch (err) {
    console.error('Resume access error:', err);
    return sendJson(res, 500, { error: 'Unexpected error retrieving resume.' });
  }
}
