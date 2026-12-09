import test from 'node:test';
import assert from 'node:assert/strict';
import Enquiry from '../models/Enquiry.js';
import { createApp } from '../server.js';
import {
  buildEnquiryEmailHtml,
  buildEnquiryEmailText,
  ENQUIRY_EMAIL_SUBJECT,
  hasValidSmtpConfig,
  sendEnquiryNotification,
} from '../config/mail.js';
import { getEnvConfig } from '../utils/env.js';

function createQueryChain(resultPromise) {
  return {
    select() {
      return this;
    },
    lean() {
      return resultPromise();
    },
    then(resolve, reject) {
      return resultPromise().then(resolve, reject);
    },
  };
}

async function withServer(app, fn) {
  const server = app.listen(0);
  await new Promise((resolve) => server.once('listening', resolve));
  const address = server.address();
  const baseUrl = `http://127.0.0.1:${address.port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

test('public enquiry submission validates input, saves to MongoDB, handles duplicates, preserves DB row on email failure, and enforces CORS', async () => {
  const prevEnv = { ...process.env };
  process.env.FRONTEND_URL = 'https://xortican-techlogic.vercel.app,http://localhost:5173';
  process.env.RECEIVER_EMAIL = 'hr@xorticantechlogic.com';

  const enquiryStore = [];
  const originals = {
    enquiryFindOne: Enquiry.findOne,
    enquiryCreate: Enquiry.create,
    enquiryFindOneAndUpdate: Enquiry.findOneAndUpdate,
  };

  Enquiry.findOne = (filter) =>
    createQueryChain(async () => {
      if (filter?.submissionHash) {
        return enquiryStore.find(
          (row) =>
            row.submissionHash === filter.submissionHash &&
            row.createdAt >= filter.createdAt.$gte
        ) || null;
      }
      return null;
    });

  Enquiry.create = async (doc) => {
    const idx = enquiryStore.length + 1;
    const saved = {
      _id: `67560000000000000000010${idx}`,
      enquiryId: `XRT-20261209-TEST0${idx}`,
      ...doc,
      createdAt: new Date(),
      updatedAt: new Date(),
      async save() {
        this.updatedAt = new Date();
        return this;
      },
    };
    enquiryStore.push(saved);
    return saved;
  };

  Enquiry.findOneAndUpdate = (filter, update) =>
    createQueryChain(async () => {
      const target = enquiryStore.find((row) => {
        if (row.enquiryId !== filter.enquiryId) return false;
        if (!filter.emailStatus) return true;
        if (filter.emailStatus.$in) return filter.emailStatus.$in.includes(row.emailStatus);
        return row.emailStatus === filter.emailStatus;
      });
      if (!target) return null;
      Object.assign(target, update);
      return target;
    });

  let mailShouldFail = false;
  const sentEmails = [];
  const app = createApp({
    async sendEnquiryNotificationOverride(enquiry) {
      if (mailShouldFail) {
        throw new Error('SMTP temporary error');
      }
      sentEmails.push(enquiry);
      return { messageId: 'msg-test-1' };
    },
  });

  try {
    await withServer(app, async (baseUrl) => {
      const invalidRes = await fetch(`${baseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'L',
          email: 'not-valid',
          phone: '123',
          location: '',
          service: '',
          subject: '',
          message: 'short',
        }),
      });
      assert.equal(invalidRes.status, 400);

      const payload = {
        name: 'Lavanya Arjunan',
        email: 'lavanya.customer@example.com',
        phone: '+91 98765 43210',
        location: 'Coimbatore',
        service: 'Website Development',
        subject: 'Company Portal Build',
        message: 'We need a clean corporate website with enquiry form.',
        source: 'contact-page',
      };
      const createRes = await fetch(`${baseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      assert.equal(createRes.status, 201);
      const createBody = await createRes.json();
      assert.equal(createBody.success, true);
      assert.match(createBody.enquiry.enquiryId, /^XRT-/);
      assert.equal(createBody.enquiry.status, 'New');
      assert.equal(createBody.enquiry.emailStatus, 'sent');
      assert.equal(sentEmails.length, 1);

      const dupRes = await fetch(`${baseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      assert.equal(dupRes.status, 409);

      mailShouldFail = true;
      const failMailRes = await fetch(`${baseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...payload,
          email: 'client2@example.com',
          subject: 'Second Enquiry',
        }),
      });
      assert.equal(failMailRes.status, 201);
      const failMailBody = await failMailRes.json();
      assert.equal(failMailBody.enquiry.emailStatus, 'failed');
      assert.equal(enquiryStore.length, 2);

      const blockedCors = await fetch(`${baseUrl}/api/health`, {
        headers: { Origin: 'https://untrusted.example.com' },
      });
      assert.equal(blockedCors.status, 403);
    });

    // Pending -> browser Web3Forms callback PATCH /api/enquiries/:id/email-status
    delete process.env.SMTP_USER;
    delete process.env.SMTP_PASS;
    const clientFallbackApp = createApp();
    await withServer(clientFallbackApp, async (baseUrl) => {
      const res = await fetch(`${baseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Browser Flow Client',
          email: 'client3@example.com',
          phone: '+91 98765 43219',
          location: 'Chennai',
          service: 'UI/UX Design',
          subject: 'Web3Forms Browser Flow',
          message: 'Testing pending -> sent status update after client delivery.',
        }),
      });
      assert.equal(res.status, 201);
      const body = await res.json();
      assert.equal(body.enquiry.emailStatus, 'pending');
      assert.equal(body.deliveryMode, 'client-web3forms');

      const patchRes = await fetch(
        `${baseUrl}/api/enquiries/${body.enquiry.enquiryId}/email-status`,
        {
          method: 'PATCH',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ emailStatus: 'sent' }),
        }
      );
      assert.equal(patchRes.status, 200);
      const patchBody = await patchRes.json();
      assert.equal(patchBody.enquiry.emailStatus, 'sent');
    });
  } finally {
    Enquiry.findOne = originals.enquiryFindOne;
    Enquiry.create = originals.enquiryCreate;
    Enquiry.findOneAndUpdate = originals.enquiryFindOneAndUpdate;
    process.env = prevEnv;
  }
});

test('Nodemailer HTML and plaintext templates contain all required customer fields and escape HTML', () => {
  const sample = {
    enquiryId: 'XRT-20261209-ABC123',
    name: '<script>alert(1)</script> Karthik',
    email: 'karthik@example.com',
    phone: '+91 98765 43210',
    location: 'Coimbatore',
    service: 'Custom Web Applications',
    subject: 'ERP Modernization',
    message: 'Need a scalable workflow portal.',
    status: 'New',
    createdAt: new Date('2026-12-09T06:00:00.000Z'),
  };

  assert.equal(ENQUIRY_EMAIL_SUBJECT, 'New Website Enquiry – Xortican Techlogic');
  const html = buildEnquiryEmailHtml(sample);
  assert.ok(html.includes('XRT-20261209-ABC123'));
  assert.ok(html.includes('Xortican Techlogic'));
  assert.ok(!html.includes('<script>alert(1)</script>'));
  assert.ok(html.includes('&lt;script&gt;alert(1)&lt;/script&gt;'));

  const text = buildEnquiryEmailText(sample);
  assert.ok(text.includes('Enquiry ID: XRT-20261209-ABC123'));
  assert.ok(text.includes('Customer Name: <script>alert(1)</script> Karthik'));
  assert.ok(text.includes('Selected Service: Custom Web Applications'));
  assert.ok(text.includes('Location: Coimbatore'));
});

test('getEnvConfig and sendEnquiryNotification handle SMTP_SECURE=false, empty SMTP_PORT, and MAIL_FROM', async () => {
  const cfg = getEnvConfig({
    SMTP_HOST: 'smtp.gmail.com',
    SMTP_PORT: '',
    SMTP_SECURE: 'false',
    SMTP_USER: 'sender@gmail.com',
    SMTP_PASS: 'app-password-16ch',
    MAIL_FROM: 'Xortican Website <sender@gmail.com>',
    RECEIVER_EMAIL: 'hr@xorticantechlogic.com',
  });

  assert.equal(cfg.smtpPort, 587);
  assert.equal(cfg.smtpSecure, false);
  assert.equal(cfg.mailFrom, 'Xortican Website <sender@gmail.com>');
  assert.equal(hasValidSmtpConfig(cfg), true);

  let sentArgs = null;
  const mockTransporter = {
    async sendMail(mailOptions) {
      sentArgs = mailOptions;
      return { messageId: 'smtp-test-id' };
    },
  };

  await sendEnquiryNotification(
    {
      enquiryId: 'XRT-20261209-SMTP1',
      name: 'Customer One',
      email: 'customer@example.com',
      phone: '+91 9876543210',
      location: 'Coimbatore',
      service: 'Website Development',
      subject: 'SMTP Test',
      message: 'Testing STARTTLS 587 and custom MAIL_FROM header.',
      status: 'New',
      createdAt: new Date('2026-12-09T09:00:00.000Z'),
    },
    cfg,
    mockTransporter
  );

  assert.equal(sentArgs.from, 'Xortican Website <sender@gmail.com>');
  assert.equal(sentArgs.to, 'hr@xorticantechlogic.com');
  assert.equal(sentArgs.replyTo, 'customer@example.com');
});

test('sendEnquiryNotification supports Brevo HTTPS port 443 API for Render Free Tier', async () => {
  const originalFetch = globalThis.fetch;
  let brevoReq = null;
  globalThis.fetch = async (url, init) => {
    brevoReq = { url: String(url), headers: init.headers, body: JSON.parse(init.body) };
    return new Response(JSON.stringify({ messageId: 'brevo-msg-123' }), { status: 201 });
  };

  try {
    const cfg = getEnvConfig({
      BREVO_API_KEY: 'xkeysib-test-key',
      RECEIVER_EMAIL: 'hr@xorticantechlogic.com',
      MAIL_FROM: 'Xortican Website <noreply@xorticantechlogic.com>',
    });

    const result = await sendEnquiryNotification(
      {
        enquiryId: 'XRT-20261209-BREVO1',
        name: 'Test02',
        email: 'test02@gmail.com',
        phone: '+91876536789',
        location: 'COIMBATORE',
        service: 'Mobile App Development',
        subject: 'Company website redesign',
        message: 'Testing HTTPS delivery on Render free tier.',
        status: 'New',
        createdAt: new Date('2026-12-09T15:15:08.660Z'),
      },
      cfg
    );

    assert.equal(brevoReq.url, 'https://api.brevo.com/v3/smtp/email');
    assert.equal(brevoReq.headers['api-key'], 'xkeysib-test-key');
    assert.equal(brevoReq.body.to[0].email, 'hr@xorticantechlogic.com');
    assert.equal(result.messageId, 'brevo-msg-123');
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test('sendEnquiryNotification delivers directly to hr@xorticantechlogic.com via HTTPS EMAIL_WEBHOOK_URL', async () => {
  const originalFetch = globalThis.fetch;
  let hookReq = null;
  globalThis.fetch = async (url, init) => {
    hookReq = { url: String(url), body: JSON.parse(init.body) };
    return new Response(JSON.stringify({ ok: true, messageId: 'gas-ok-1' }), { status: 200 });
  };

  try {
    const cfg = getEnvConfig({
      EMAIL_WEBHOOK_URL: 'https://script.google.com/macros/s/demo/exec',
      RECEIVER_EMAIL: 'hr@xorticantechlogic.com',
    });

    const result = await sendEnquiryNotification(
      {
        enquiryId: 'XRT-20261209-HOOK1',
        name: 'Test02',
        email: 'test02@gmail.com',
        phone: '+91876536789',
        location: 'COIMBATORE',
        service: 'Mobile App Development',
        subject: 'Company website redesign',
        message: 'Testing direct HR delivery via HTTPS webhook.',
        status: 'New',
        createdAt: new Date('2026-12-09T15:15:08.660Z'),
      },
      cfg
    );

    assert.equal(hookReq.body.to, 'hr@xorticantechlogic.com');
    assert.equal(hookReq.body.enquiryId, 'XRT-20261209-HOOK1');
    assert.equal(result.messageId, 'gas-ok-1');
  } finally {
    globalThis.fetch = originalFetch;
  }
});
