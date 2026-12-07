import crypto from 'node:crypto';

export const MAX_RESUME_BYTES = 5 * 1024 * 1024; // 5 MB

export const ALLOWED_EXTENSIONS = new Set(['pdf', 'doc', 'docx']);

export const ALLOWED_MIME_TYPES = new Set([
  'application/pdf',
  'application/msword',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'application/octet-stream', // Fallback when OS omits Office MIME; verified via extension + magic bytes
]);

const MIME_BY_EXT = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
};

const RATE_STORE = new Map();

export function getEnvConfig(env = process.env) {
  return {
    supabaseUrl: (env.SUPABASE_URL || '').replace(/\/+$/, ''),
    supabaseServiceKey: env.SUPABASE_SERVICE_ROLE_KEY || '',
    resumeBucket: env.SUPABASE_RESUME_BUCKET || 'candidate-resumes',
    resendApiKey: env.RESEND_API_KEY || '',
    resendFromEmail: env.RESEND_FROM_EMAIL || 'Xortican Careers <careers@xorticantechnologies.com>',
    recruitmentEmail: env.CAREER_RECRUITMENT_EMAIL || 'contact@xorticantechnologies.com',
    resumeSignSecret: env.RESUME_SIGN_SECRET || env.SUPABASE_SERVICE_ROLE_KEY || '',
    appBaseUrl: (
      env.APP_BASE_URL ||
      (env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${env.VERCEL_PROJECT_PRODUCTION_URL}` : '') ||
      (env.VERCEL_URL ? `https://${env.VERCEL_URL}` : '') ||
      'https://xortican-techlogic.vercel.app'
    ).replace(/\/+$/, ''),
  };
}

export function getMissingEnvKeys(config) {
  const missing = [];
  if (!config.supabaseUrl) missing.push('SUPABASE_URL');
  if (!config.supabaseServiceKey) missing.push('SUPABASE_SERVICE_ROLE_KEY');
  return missing;
}

export function getClientIp(req) {
  const fwd = req?.headers?.['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.trim()) {
    return fwd.split(',')[0].trim();
  }
  return req?.headers?.['x-real-ip'] || req?.socket?.remoteAddress || 'unknown';
}

export function checkRateLimit(key, maxRequests = 10, windowMs = 15 * 60 * 1000) {
  const now = Date.now();
  const cutoff = now - windowMs;
  const entries = (RATE_STORE.get(key) || []).filter((ts) => ts > cutoff);

  if (entries.length >= maxRequests) {
    const oldest = entries[0];
    return {
      allowed: false,
      retryAfterSeconds: Math.max(1, Math.ceil((oldest + windowMs - now) / 1000)),
    };
  }

  entries.push(now);
  RATE_STORE.set(key, entries);
  return { allowed: true, retryAfterSeconds: 0 };
}

export function sanitizeText(value, maxLength = 300) {
  if (typeof value !== 'string') return '';
  const cleaned = Array.from(value)
    .filter((ch) => {
      const code = ch.codePointAt(0);
      if (code === 9 || code === 10 || code === 13) return true;
      return !(code < 32 || code === 127);
    })
    .join('')
    .replace(/\r\n/g, '\n')
    .trim();
  return cleaned.slice(0, maxLength);
}

export function sanitizeEmail(value) {
  return sanitizeText(value, 254).toLowerCase();
}

export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
}

export function isValidPhone(phone) {
  if (!/^[+\d\s\-()]{7,20}$/.test(phone)) return false;
  const digits = phone.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function validateOptionalUrl(rawValue, label) {
  const trimmed = sanitizeText(rawValue, 500);
  if (!trimmed) return { value: null, error: null };
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
      return { value: null, error: `${label} must start with http:// or https://.` };
    }
    return { value: parsed.toString(), error: null };
  } catch {
    return { value: null, error: `Please enter a valid URL for ${label}.` };
  }
}

export function getFileExtension(fileName) {
  if (typeof fileName !== 'string') return '';
  const parts = fileName.trim().toLowerCase().split('.');
  return parts.length > 1 ? parts.pop() : '';
}

export function sanitizeFileName(fileName) {
  const base = sanitizeText(fileName, 120)
    .replace(/\.[^.]+$/, '')
    .replace(/[^a-zA-Z0-9-_]+/g, '-')
    .replace(/-+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 60);
  return base || 'resume';
}

export function validateResumeMetadata({ fileName, mimeType, fileSize }) {
  const safeName = sanitizeText(fileName, 180);
  const ext = getFileExtension(safeName);
  const normalizedMime = sanitizeText(mimeType, 140).toLowerCase();
  const size = Number(fileSize);

  if (!safeName || !ALLOWED_EXTENSIONS.has(ext)) {
    return { valid: false, error: 'Only PDF, DOC, and DOCX resume files are allowed.' };
  }

  if (!normalizedMime || !ALLOWED_MIME_TYPES.has(normalizedMime)) {
    return { valid: false, error: 'Unsupported resume file MIME type. Upload PDF, DOC, or DOCX.' };
  }

  if (!Number.isFinite(size) || size <= 0) {
    return { valid: false, error: 'Uploaded resume file cannot be empty.' };
  }

  if (size > MAX_RESUME_BYTES) {
    return { valid: false, error: 'Resume file size must not exceed 5 MB.' };
  }

  return {
    valid: true,
    ext,
    canonicalMime: normalizedMime === 'application/octet-stream' ? MIME_BY_EXT[ext] : normalizedMime,
    safeName,
    size,
  };
}

export function verifyMagicBytes(buffer, ext) {
  if (!buffer || buffer.length < 4) return false;

  if (ext === 'pdf') {
    // %PDF-
    return buffer[0] === 0x25 && buffer[1] === 0x50 && buffer[2] === 0x44 && buffer[3] === 0x46;
  }

  if (ext === 'docx') {
    // OOXML ZIP header: PK\x03\x04
    return buffer[0] === 0x50 && buffer[1] === 0x4b && buffer[2] === 0x03 && buffer[3] === 0x04;
  }

  if (ext === 'doc') {
    // Legacy CFBF/OLE2 header: D0 CF 11 E0
    return (
      buffer.length >= 8 &&
      buffer[0] === 0xd0 &&
      buffer[1] === 0xcf &&
      buffer[2] === 0x11 &&
      buffer[3] === 0xe0
    );
  }

  return false;
}

export function validateApplicationPayload(raw = {}) {
  const errors = {};

  if (sanitizeText(raw.companyWebsite, 120)) {
    return { valid: false, isSpam: true, errors: { form: 'Invalid submission.' } };
  }

  const fullName = sanitizeText(raw.fullName, 120);
  const email = sanitizeEmail(raw.email);
  const phone = sanitizeText(raw.phone, 24);
  const jobRole = sanitizeText(raw.jobRole, 120);
  const candidateType = sanitizeText(raw.candidateType, 20);
  const resumeStorageRef = sanitizeText(raw.resumeStorageRef, 260);
  const additionalInfo = sanitizeText(raw.additionalInfo, 2000) || null;

  if (fullName.length < 2) errors.fullName = 'Full Name is required.';
  if (!isValidEmail(email)) errors.email = 'Please enter a valid Email Address.';
  if (!isValidPhone(phone)) errors.phone = 'Please enter a valid Phone Number.';
  if (!jobRole) errors.jobRole = 'Please select the Job Role you are applying for.';
  if (candidateType !== 'Fresher' && candidateType !== 'Experienced') {
    errors.candidateType = 'Please select Candidate Type (Fresher or Experienced).';
  }

  const resumeMeta = validateResumeMetadata({
    fileName: raw.resumeFileName,
    mimeType: raw.resumeMimeType,
    fileSize: raw.resumeFileSize,
  });
  if (!resumeMeta.valid) {
    errors.resumeFile = resumeMeta.error;
  }

  if (!/^resumes\/\d{4}-\d{2}\/[a-zA-Z0-9._-]+\.(pdf|doc|docx)$/.test(resumeStorageRef)) {
    errors.resumeFile = 'Please upload your resume before submitting.';
  }

  const linkedinCheck = validateOptionalUrl(raw.linkedinUrl, 'LinkedIn Profile');
  if (linkedinCheck.error) errors.linkedinUrl = linkedinCheck.error;

  const portfolioCheck = validateOptionalUrl(raw.portfolioUrl, 'Portfolio / GitHub URL');
  if (portfolioCheck.error) errors.portfolioUrl = portfolioCheck.error;

  let fresherFields = {
    qualification: null,
    degree_course: null,
    college: null,
    graduation_year: null,
    projects: null,
    internship_experience: null,
  };

  let experiencedFields = {
    total_experience: null,
    current_company: null,
    current_designation: null,
    previous_experience: null,
    current_ctc: null,
    expected_ctc: null,
    notice_period: null,
    last_working_date: null,
  };

  let skills = '';

  if (candidateType === 'Fresher') {
    const qualification = sanitizeText(raw.qualification, 120);
    const degreeCourse = sanitizeText(raw.degreeCourse, 150);
    const college = sanitizeText(raw.college, 180);
    const graduationYear = sanitizeText(raw.graduationYear, 10);
    skills = sanitizeText(raw.skills, 600);
    const projects = sanitizeText(raw.projects, 1800);
    const internshipExperience = sanitizeText(raw.internshipExperience, 1000) || null;

    if (!qualification) errors.qualification = 'Highest Qualification is required.';
    if (!degreeCourse) errors.degreeCourse = 'Degree / Course is required.';
    if (!college) errors.college = 'College / University Name is required.';
    if (!/^(19[89]\d|20[0-3]\d)$/.test(graduationYear)) {
      errors.graduationYear = 'Please enter a valid Graduation Year (e.g. 2025).';
    }
    if (!skills) errors.skills = 'Technical Skills are required.';
    if (!projects) errors.projects = 'Relevant Projects details are required.';

    fresherFields = {
      qualification,
      degree_course: degreeCourse,
      college,
      graduation_year: graduationYear,
      projects,
      internship_experience: internshipExperience,
    };
  } else if (candidateType === 'Experienced') {
    const totalExperience = sanitizeText(raw.totalExperience, 60);
    const currentCompany = sanitizeText(raw.currentCompany, 150);
    const currentDesignation = sanitizeText(raw.currentDesignation, 150);
    const previousExperience = sanitizeText(raw.previousExperience, 1800);
    skills = sanitizeText(raw.skills, 600);
    const currentCtc = sanitizeText(raw.currentCtc, 60) || null;
    const expectedCtc = sanitizeText(raw.expectedCtc, 60);
    const noticePeriod = sanitizeText(raw.noticePeriod, 60);
    const lastWorkingRaw = sanitizeText(raw.lastWorkingDate, 20);

    if (!totalExperience) errors.totalExperience = 'Total Years of Experience is required.';
    if (!currentCompany) errors.currentCompany = 'Current Company is required.';
    if (!currentDesignation) errors.currentDesignation = 'Current Designation is required.';
    if (!previousExperience) errors.previousExperience = 'Previous Company / Work Experience is required.';
    if (!skills) errors.skills = 'Relevant Technical Skills are required.';
    if (!expectedCtc) errors.expectedCtc = 'Expected CTC is required.';
    if (!noticePeriod) errors.noticePeriod = 'Notice Period is required.';

    let lastWorkingDate = null;
    if (lastWorkingRaw) {
      if (!/^\d{4}-\d{2}-\d{2}$/.test(lastWorkingRaw)) {
        errors.lastWorkingDate = 'Please provide a valid Last Working Date.';
      } else {
        lastWorkingDate = lastWorkingRaw;
      }
    }

    experiencedFields = {
      total_experience: totalExperience,
      current_company: currentCompany,
      current_designation: currentDesignation,
      previous_experience: previousExperience,
      current_ctc: currentCtc,
      expected_ctc: expectedCtc,
      notice_period: noticePeriod,
      last_working_date: lastWorkingDate,
    };
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, isSpam: false, errors };
  }

  return {
    valid: true,
    isSpam: false,
    errors: {},
    record: {
      full_name: fullName,
      email,
      phone,
      job_role: jobRole,
      candidate_type: candidateType,
      ...fresherFields,
      skills,
      ...experiencedFields,
      resume_storage_ref: resumeStorageRef,
      resume_file_name: resumeMeta.safeName,
      resume_mime_type: resumeMeta.canonicalMime,
      resume_file_size: resumeMeta.size,
      linkedin_url: linkedinCheck.value,
      portfolio_url: portfolioCheck.value,
      additional_info: additionalInfo,
      application_status: 'New',
    },
  };
}

export function signResumeToken(applicationId, secret, ttlSeconds = 7 * 24 * 60 * 60) {
  const exp = Math.floor(Date.now() / 1000) + ttlSeconds;
  const sig = crypto
    .createHmac('sha256', secret)
    .update(`${applicationId}:${exp}`)
    .digest('hex');
  return { exp, sig };
}

export function verifyResumeToken(applicationId, expStr, sig, secret) {
  if (!applicationId || !expStr || !sig || !secret) return false;
  const exp = Number(expStr);
  if (!Number.isFinite(exp) || Math.floor(Date.now() / 1000) > exp) return false;

  const expected = crypto
    .createHmac('sha256', secret)
    .update(`${applicationId}:${exp}`)
    .digest('hex');

  const sigBuf = Buffer.from(sig, 'utf8');
  const expectedBuf = Buffer.from(expected, 'utf8');
  if (sigBuf.length !== expectedBuf.length) return false;
  return crypto.timingSafeEqual(sigBuf, expectedBuf);
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function readJsonBody(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  const chunks = [];
  for await (const chunk of req) {
    chunks.push(chunk);
  }
  const raw = Buffer.concat(chunks).toString('utf8');
  if (!raw) return {};
  return JSON.parse(raw);
}

export function sendJson(res, statusCode, payload, extraHeaders = {}) {
  res.statusCode = statusCode;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  for (const [k, v] of Object.entries(extraHeaders)) {
    res.setHeader(k, v);
  }
  res.end(JSON.stringify(payload));
}

export function buildCompanyEmailPayload({ record, applicationId, secureResumeUrl }) {
  const subject = `New Job Application – ${record.full_name} – ${record.job_role}`;

  const detailRows =
    record.candidate_type === 'Fresher'
      ? [
          ['Highest Qualification', record.qualification],
          ['Degree / Course', record.degree_course],
          ['College / University', record.college],
          ['Graduation Year', record.graduation_year],
          ['Technical Skills', record.skills],
          ['Relevant Projects', record.projects],
          ['Internship Experience', record.internship_experience || 'Not provided'],
        ]
      : [
          ['Total Experience', record.total_experience],
          ['Current Company', record.current_company],
          ['Current Designation', record.current_designation],
          ['Previous Work Experience', record.previous_experience],
          ['Relevant Technical Skills', record.skills],
          ['Current CTC', record.current_ctc || 'Not provided'],
          ['Expected CTC', record.expected_ctc],
          ['Notice Period', record.notice_period],
          ['Last Working Date', record.last_working_date || 'Not provided'],
        ];

  const allRows = [
    ['Application ID', applicationId],
    ['Candidate Name', record.full_name],
    ['Email', record.email],
    ['Phone', record.phone],
    ['Job Role', record.job_role],
    ['Candidate Category', record.candidate_type],
    ...detailRows,
    ['LinkedIn Profile', record.linkedin_url || 'Not provided'],
    ['Portfolio / GitHub URL', record.portfolio_url || 'Not provided'],
    ['Additional Information', record.additional_info || 'None provided'],
  ];

  const htmlRows = allRows
    .map(
      ([label, val]) =>
        `<tr>
          <td style="padding:10px 14px;border-bottom:1px solid #E8ECF3;color:#667085;font-size:13px;font-weight:600;width:210px;vertical-align:top;">${escapeHtml(label)}</td>
          <td style="padding:10px 14px;border-bottom:1px solid #E8ECF3;color:#202B45;font-size:13px;line-height:1.5;white-space:pre-wrap;">${escapeHtml(val)}</td>
        </tr>`
    )
    .join('');

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#F7F9FC;padding:24px;color:#202B45;">
      <div style="max-width:680px;margin:0 auto;background:#FFFFFF;border:1px solid #E8ECF3;border-radius:16px;overflow:hidden;">
        <div style="background:#202B45;padding:20px 24px;color:#FFFFFF;">
          <p style="margin:0;font-size:11px;letter-spacing:0.16em;text-transform:uppercase;color:#F28533;font-weight:700;">Xortican Recruitment Desk</p>
          <h2 style="margin:6px 0 0;font-size:20px;">${escapeHtml(subject)}</h2>
        </div>
        <div style="padding:20px 24px;">
          <table style="width:100%;border-collapse:collapse;">${htmlRows}</table>
          <div style="margin-top:22px;padding:16px;background:#E6F5FB;border-radius:12px;border:1px solid #0894CC;">
            <p style="margin:0 0 10px;font-size:13px;font-weight:700;color:#202B45;">Secure Resume Access (${escapeHtml(record.resume_file_name)})</p>
            <a href="${escapeHtml(secureResumeUrl)}" style="display:inline-block;padding:10px 18px;background:#0894CC;color:#FFFFFF;text-decoration:none;border-radius:999px;font-size:13px;font-weight:600;">Download Private Resume</a>
            <p style="margin:8px 0 0;font-size:11px;color:#667085;">This signed link is access-protected and expires after 7 days.</p>
          </div>
        </div>
      </div>
    </div>
  `;

  const text = [
    subject,
    '',
    ...allRows.map(([k, v]) => `${k}: ${v}`),
    `Secure Resume Link (${record.resume_file_name}): ${secureResumeUrl}`,
  ].join('\n');

  return { subject, html, text };
}

export function buildCandidateAckEmailPayload({ record }) {
  const subject = 'Your Application Has Been Received – Xortican Technologies';
  const messageBody =
    'Thank you for your interest in joining Xortican Technologies. We have successfully received your application. Our recruitment team will review your profile and contact you if your qualifications match our requirements.';

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;background:#F7F9FC;padding:24px;color:#202B45;">
      <div style="max-width:600px;margin:0 auto;background:#FFFFFF;border:1px solid #E8ECF3;border-radius:16px;overflow:hidden;">
        <div style="background:#0894CC;padding:20px 24px;color:#FFFFFF;">
          <h2 style="margin:0;font-size:20px;">${escapeHtml(subject)}</h2>
        </div>
        <div style="padding:24px;font-size:14px;line-height:1.7;color:#202B45;">
          <p style="margin-top:0;">Dear ${escapeHtml(record.full_name)},</p>
          <p>${escapeHtml(messageBody)}</p>
          <div style="margin:18px 0;padding:14px 16px;background:#F7F9FC;border:1px solid #E8ECF3;border-radius:12px;font-size:13px;color:#667085;">
            <strong style="color:#202B45;">Applied Role:</strong> ${escapeHtml(record.job_role)}<br/>
            <strong style="color:#202B45;">Candidate Category:</strong> ${escapeHtml(record.candidate_type)}<br/>
            <strong style="color:#202B45;">Submitted Resume:</strong> ${escapeHtml(record.resume_file_name)}
          </div>
          <p style="margin-bottom:0;color:#667085;font-size:13px;">Warm regards,<br/><strong style="color:#202B45;">Xortican Technologies Recruitment Team</strong></p>
        </div>
      </div>
    </div>
  `;

  const text = `Dear ${record.full_name},\n\n${messageBody}\n\nApplied Role: ${record.job_role}\nCandidate Category: ${record.candidate_type}\n\nWarm regards,\nXortican Technologies Recruitment Team`;

  return { subject, html, text };
}
