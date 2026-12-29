import assert from 'node:assert/strict';
import { after, before, test } from 'node:test';
import app from '../app.js';

let server;
let baseUrl;

before(async () => {
  server = app.listen(0);
  await new Promise((resolve, reject) => {
    server.once('listening', resolve);
    server.once('error', reject);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test('renders the converter form', async () => {
  const response = await fetch(baseUrl);
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /<h1>Code Converter<\/h1>/);
  assert.match(html, /name="sourceLanguage"/);
  assert.match(html, /name="targetLanguage"/);
});

test('converts submitted code and renders the result', async () => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      sourceLanguage: 'javascript',
      targetLanguage: 'python',
      code: 'console.log("hi");',
    }),
  });
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.match(html, /print\(&#34;hi&#34;\)/);
});

test('rejects matching languages and preserves submitted code', async () => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      sourceLanguage: 'python',
      targetLanguage: 'python',
      code: 'value = 1',
    }),
  });
  const html = await response.text();

  assert.equal(response.status, 400);
  assert.match(html, /Choose two different languages\./);
  assert.match(html, /<textarea[^>]*>value = 1<\/textarea>/);
});

test('escapes submitted code in the rendered page', async () => {
  const response = await fetch(baseUrl, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      sourceLanguage: 'javascript',
      targetLanguage: 'python',
      code: '<script>alert("x")</script>',
    }),
  });
  const html = await response.text();

  assert.equal(response.status, 200);
  assert.doesNotMatch(html, /<script>alert/);
  assert.match(html, /&lt;script&gt;/);
});
