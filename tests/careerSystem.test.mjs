import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildCandidateAckEmailPayload,
  buildCompanyEmailPayload,
  checkRateLimit,
  MAX_RESUME_BYTES,
  signResumeToken,
  validateApplicationPayload,
  validateResumeMetadata,
  verifyMagicBytes,
  verifyResumeToken,
} from '../api/_lib/careerConfig.js';
import { processCareerSubmission } from '../api/career-application.js';

const BASE_FRESHER = {
  fullName: 'Arjun Krishnan',
  email: 'Arjun.K@Example.com',
  phone: '+91 98765 43210',
  jobRole: 'Frontend & React Developer',
  candidateType: 'Fresher',
  qualification: 'B.E. / B.Tech',
  degreeCourse: 'Computer Science & Engineering',
  college: 'PSG College of Technology',
  graduationYear: '2025',
  skills: 'React, JavaScript, Tailwind CSS, SQL',
  projects: 'Built a real-time inventory dashboard using React and PostgreSQL.',
  internshipExperience: '3 months frontend intern at Coimbatore software studio.',
  resumeStorageRef: 'resumes/2026-12/550e8400-e29b-41d4-a716-446655440000-arjun.pdf',
  resumeFileName: 'Arjun_Resume.pdf',
  resumeMimeType: 'application/pdf',
  resumeFileSize: 245760,
  linkedinUrl: 'https://linkedin.com/in/arjunk',
  portfolioUrl: 'https://github.com/arjunk',
  additionalInfo: 'Available to join immediately.',
};

const BASE_EXPERIENCED = {
  fullName: 'Priya Dharshini',
  email: 'priya.dev@example.com',
  phone: '+91 98422 11223',
  jobRole: 'Full-Stack Node.js Engineer',
  candidateType: 'Experienced',
  totalExperience: '4 Years',
  currentCompany: 'Covai Cloud Systems',
  currentDesignation: 'Software Engineer',
  previousExperience: 'Led API services and React CRM modules across two B2B SaaS products.',
  skills: 'React, TypeScript, Node.js, PostgreSQL, Docker',
  currentCtc: '8.5 LPA',
  expectedCtc: '12 LPA',
  noticePeriod: '30 Days',
  lastWorkingDate: '',
  resumeStorageRef: 'resumes/2026-12/550e8400-e29b-41d4-a716-446655440001-priya.docx',
  resumeFileName: 'Priya_CV.docx',
  resumeMimeType: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  resumeFileSize: 412000,
};

test('validates Fresher application and nulls out Experienced columns', () => {
  const res = validateApplicationPayload(BASE_FRESHER);
  assert.equal(res.valid, true);
  assert.equal(res.record.email, 'arjun.k@example.com');
  assert.equal(res.record.candidate_type, 'Fresher');
  assert.equal(res.record.application_status, 'New');
  assert.equal(res.record.qualification, 'B.E. / B.Tech');
  assert.equal(res.record.degree_course, 'Computer Science & Engineering');
  assert.equal(res.record.total_experience, null);
  assert.equal(res.record.current_company, null);
  assert.equal(res.record.expected_ctc, null);
});

test('validates Experienced application and nulls out Fresher columns', () => {
  const res = validateApplicationPayload(BASE_EXPERIENCED);
  assert.equal(res.valid, true);
  assert.equal(res.record.candidate_type, 'Experienced');
  assert.equal(res.record.current_company, 'Covai Cloud Systems');
  assert.equal(res.record.expected_ctc, '12 LPA');
  assert.equal(res.record.notice_period, '30 Days');
  assert.equal(res.record.last_working_date, null);
  assert.equal(res.record.college, null);
  assert.equal(res.record.graduation_year, null);
});

test('rejects invalid URLs, path traversal resume refs, and spam honeypot', () => {
  const spam = validateApplicationPayload({ ...BASE_FRESHER, companyWebsite: 'https://spam.example' });
  assert.equal(spam.valid, false);
  assert.equal(spam.isSpam, true);

  const badUrl = validateApplicationPayload({
    ...BASE_FRESHER,
    portfolioUrl: 'javascript:alert(1)',
    resumeStorageRef: '../etc/passwd.pdf',
  });
  assert.equal(badUrl.valid, false);
  assert.ok(badUrl.errors.portfolioUrl);
  assert.ok(badUrl.errors.resumeFile);
});

test('enforces resume types, 5 MB limit, and magic-byte signatures', () => {
  assert.equal(
    validateResumeMetadata({
      fileName: 'malware.exe',
      mimeType: 'application/x-msdownload',
      fileSize: 1024,
    }).valid,
    false
  );
  assert.equal(
    validateResumeMetadata({
      fileName: 'oversize.pdf',
      mimeType: 'application/pdf',
      fileSize: MAX_RESUME_BYTES + 1,
    }).valid,
    false
  );
  assert.equal(
    validateResumeMetadata({
      fileName: 'resume.doc',
      mimeType: 'application/msword',
      fileSize: MAX_RESUME_BYTES,
    }).valid,
    true
  );

  assert.equal(verifyMagicBytes(Buffer.from('%PDF-1.7'), 'pdf'), true);
  assert.equal(verifyMagicBytes(Buffer.from('NOT-A-PDF'), 'pdf'), false);
  assert.equal(verifyMagicBytes(Buffer.from([0x50, 0x4b, 0x03, 0x04]), 'docx'), true);
  assert.equal(
    verifyMagicBytes(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]), 'doc'),
    true
  );
});

test('signs and verifies time-limited HMAC resume tokens securely', () => {
  const secret = 'test-signing-secret-with-at-least-32-chars';
  const { exp, sig } = signResumeToken('app-123', secret, 3600);
  assert.equal(verifyResumeToken('app-123', String(exp), sig, secret), true);
  assert.equal(verifyResumeToken('app-999', String(exp), sig, secret), false);
  assert.equal(verifyResumeToken('app-123', String(exp), '0'.repeat(sig.length), secret), false);
  assert.equal(verifyResumeToken('app-123', '1000', sig, secret), false);
});

test('generates required company notification and candidate acknowledgement email subjects/bodies', () => {
  const validation = validateApplicationPayload(BASE_FRESHER);
  const companyEmail = buildCompanyEmailPayload({
    record: validation.record,
    applicationId: 'app-uuid-1',
    secureResumeUrl: 'https://xortican-techlogic.vercel.app/api/career-resume?id=app-uuid-1&exp=999&sig=abc',
  });
  assert.equal(
    companyEmail.subject,
    'New Job Application – Arjun Krishnan – Frontend & React Developer'
  );
  assert.ok(companyEmail.text.includes('PSG College of Technology'));
  assert.ok(companyEmail.text.includes('/api/career-resume?id=app-uuid-1'));

  const ackEmail = buildCandidateAckEmailPayload({ record: validation.record });
  assert.equal(
    ackEmail.subject,
    'Your Application Has Been Received – Xortican Technologies'
  );
  assert.ok(
    ackEmail.text.includes(
      'Thank you for your interest in joining Xortican Technologies. We have successfully received your application. Our recruitment team will review your profile and contact you if your qualifications match our requirements.'
    )
  );
});

test('saves application before email dispatch and preserves saved DB record if Resend fails', async () => {
  const originalFetch = global.fetch;
  const actions = [];

  global.fetch = async (url, options = {}) => {
    const u = String(url);
    if (u.includes('/storage/v1/object/')) {
      actions.push('verify-storage');
      return new Response(new Uint8Array([0x25, 0x50, 0x44, 0x46, 0x2d]), {
        status: 206,
        headers: { 'content-range': 'bytes 0-4/245760', 'content-length': '5' },
      });
    }
    if (u.includes('/rest/v1/candidate_applications') && (!options.method || options.method === 'GET')) {
      actions.push('check-duplicate');
      return new Response(JSON.stringify([]), { status: 200 });
    }
    if (u.includes('/rest/v1/candidate_applications') && options.method === 'POST') {
      actions.push('insert-db');
      return new Response(JSON.stringify([{ id: 'uuid-saved-1', application_status: 'New' }]), {
        status: 201,
      });
    }
    if (u === 'https://api.resend.com/emails') {
      actions.push('send-email');
      return new Response('Resend outage', { status: 500 });
    }
    throw new Error(`Unexpected fetch: ${u}`);
  };

  try {
    const result = await processCareerSubmission({
      body: BASE_FRESHER,
      clientIp: '203.0.113.10',
      config: {
        supabaseUrl: 'https://demo.supabase.co',
        supabaseServiceKey: 'service-role-key',
        resumeBucket: 'candidate-resumes',
        resendApiKey: 're_test_key',
        resendFromEmail: 'Xortican Careers <careers@xorticantechnologies.com>',
        recruitmentEmail: 'contact@xorticantechnologies.com',
        resumeSignSecret: 'test-signing-secret-with-at-least-32-chars',
        appBaseUrl: 'https://xortican-techlogic.vercel.app',
      },
    });

    assert.equal(result.status, 201);
    assert.equal(result.body.success, true);
    assert.equal(result.body.applicationId, 'uuid-saved-1');
    assert.equal(result.body.applicationStatus, 'New');
    assert.equal(result.body.emailDelivered, false);
    assert.deepEqual(actions.slice(0, 4), ['verify-storage', 'check-duplicate', 'insert-db', 'send-email']);
  } finally {
    global.fetch = originalFetch;
  }
});

test('applies rate limiting beyond threshold', () => {
  const key = `test-ip-${Date.now()}`;
  for (let i = 0; i < 6; i += 1) {
    assert.equal(checkRateLimit(key, 6, 60_000).allowed, true);
  }
  assert.equal(checkRateLimit(key, 6, 60_000).allowed, false);
});
