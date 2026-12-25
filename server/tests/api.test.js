import { after, before, describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createApp } from '../src/app.js';
import { env } from '../src/config/env.js';
import { SEED_PORTFOLIO } from '../src/data/seedPortfolio.js';
import { matchAssistantAnswer } from '../src/utils/assistantMatcher.js';
import { sanitizeText, validateAssistantPayload, validateInquiryPayload } from '../src/utils/validate.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEV_STORE_PATH = path.resolve(__dirname, '../data/inquiries.dev.json');

let server;
let baseUrl;

before(async () => {
  const app = createApp({ serveStatic: false });
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const address = server.address();
  baseUrl = `http://127.0.0.1:${address.port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()));
  });
});

async function requestJson(path, options = {}) {
  const response = await fetch(`${baseUrl}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  });
  const body = await response.json();
  return { status: response.status, body };
}

describe('validation and sanitization helpers', () => {
  it('strips angle brackets and normalizes whitespace', () => {
    assert.equal(sanitizeText('  <b>Hello</b>   world\u0000 '), 'bHello/b world');
  });

  it('rejects invalid inquiry payloads', () => {
    const result = validateInquiryPayload({
      name: 'A',
      email: 'not-an-email',
      topic: 'Unknown',
      message: 'short',
    });
    assert.equal(result.valid, false);
    assert.ok(result.errors.name);
    assert.ok(result.errors.email);
    assert.ok(result.errors.topic);
    assert.ok(result.errors.message);
  });

  it('accepts valid inquiry payloads', () => {
    const result = validateInquiryPayload({
      name: 'Riya Sharma',
      email: 'RIYA@Example.com',
      topic: 'Freelance project',
      message: 'Interested in building a React + Express product catalog.',
    });
    assert.equal(result.valid, true);
    assert.equal(result.data.email, 'riya@example.com');
  });

  it('validates assistant questions', () => {
    assert.equal(validateAssistantPayload({ question: 'x' }).valid, false);
    assert.equal(validateAssistantPayload({ question: 'What is WeLook?' }).valid, true);
  });
});

describe('assistant matcher', () => {
  it('answers specific project questions from portfolio data', () => {
    const reply = matchAssistantAnswer('Tell me about WeLook', SEED_PORTFOLIO);
    assert.match(reply.answer, /WeLook/);
    assert.equal(reply.jump, '#projects');
  });

  it('answers certification questions', () => {
    const reply = matchAssistantAnswer('What AWS cert do you have?', SEED_PORTFOLIO);
    assert.match(reply.answer, /AWS Cloud Practitioner/);
    assert.equal(reply.jump, '#experience');
  });
});

describe('Express API routes', () => {
  it('GET /api/health returns service status and database state', async () => {
    const { status, body } = await requestJson('/api/health');
    assert.equal(status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.status, 'ok');
    assert.equal(typeof body.data.databaseConnected, 'boolean');
  });

  it('GET /api/portfolio returns structured portfolio data without Secondary School', async () => {
    const { status, body } = await requestJson('/api/portfolio');
    assert.equal(status, 200);
    assert.equal(body.success, true);
    assert.equal(body.data.profile.name, 'Rajeev Das');
    assert.equal(body.data.projects.length, 6);
    assert.equal(
      body.data.educationSchools.some((school) => school.id === 'ssc'),
      false
    );
  });

  it('GET /api/projects filters by stack and rejects invalid filters', async () => {
    const ok = await requestJson('/api/projects?stack=mern');
    assert.equal(ok.status, 200);
    assert.equal(ok.body.meta.count, 3);

    const bad = await requestJson('/api/projects?stack=invalid');
    assert.equal(bad.status, 400);
    assert.equal(bad.body.success, false);
    assert.equal(bad.body.error.code, 'INVALID_FILTER');
  });

  it('GET /api/skills filters by layer and rejects invalid layers', async () => {
    const ok = await requestJson('/api/skills?layer=frontend');
    assert.equal(ok.status, 200);
    assert.equal(ok.body.data.stackBreakdown.length, 2);

    const bad = await requestJson('/api/skills?layer=mobile');
    assert.equal(bad.status, 400);
    assert.equal(bad.body.error.code, 'INVALID_FILTER');
  });

  it('POST /api/assistant/ask validates input and returns grounded answer', async () => {
    const bad = await requestJson('/api/assistant/ask', {
      method: 'POST',
      body: JSON.stringify({ question: ' ' }),
    });
    assert.equal(bad.status, 400);
    assert.equal(bad.body.error.code, 'VALIDATION_ERROR');

    const ok = await requestJson('/api/assistant/ask', {
      method: 'POST',
      body: JSON.stringify({ question: 'Tell me about ChatUs', source: 'drawer' }),
    });
    assert.equal(ok.status, 200);
    assert.equal(ok.body.success, true);
    assert.match(ok.body.data.answer, /ChatUs/);
  });

  it('POST /api/inquiries validates input and falls back to local dev store when MONGODB_URI is unset', async () => {
    const bad = await requestJson('/api/inquiries', {
      method: 'POST',
      body: JSON.stringify({ name: 'A', email: 'bad', message: 'short' }),
    });
    assert.equal(bad.status, 400);
    assert.equal(bad.body.error.code, 'VALIDATION_ERROR');

    const prevProd = env.isProduction;
    const prevUri = env.mongoUri;
    try {
      env.isProduction = false;
      env.mongoUri = '';

      const saved = await requestJson('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          name: 'Riya Sharma',
          email: 'riya@example.com',
          topic: 'Freelance project',
          message: 'Would love to discuss a React and Node web application.',
        }),
      });
      assert.equal(saved.status, 201);
      assert.equal(saved.body.success, true);
      assert.equal(saved.body.meta.storage, 'local-file');

      env.isProduction = true;
      const prodNoDb = await requestJson('/api/inquiries', {
        method: 'POST',
        body: JSON.stringify({
          name: 'Riya Sharma',
          email: 'riya@example.com',
          topic: 'Freelance project',
          message: 'Would love to discuss a React and Node web application.',
        }),
      });
      assert.equal(prodNoDb.status, 503);
      assert.equal(prodNoDb.body.error.code, 'DATABASE_UNAVAILABLE');
    } finally {
      env.isProduction = prevProd;
      env.mongoUri = prevUri;
      await fs.rm(DEV_STORE_PATH, { force: true });
    }
  });

  it('handles malformed JSON and unknown routes without leaking stack traces', async () => {
    const malformed = await fetch(`${baseUrl}/api/inquiries`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: '{bad json',
    });
    const malformedBody = await malformed.json();
    assert.equal(malformed.status, 400);
    assert.equal(malformedBody.error.code, 'INVALID_JSON');
    assert.equal(malformedBody.stack, undefined);

    const notFound = await requestJson('/api/does-not-exist');
    assert.equal(notFound.status, 404);
    assert.equal(notFound.body.error.code, 'NOT_FOUND');
  });
});
