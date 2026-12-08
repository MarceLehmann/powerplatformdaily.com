import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../assets/js/submission.js', import.meta.url), 'utf8');
function browser(fetch, endpoint = 'https://intake.example.org/submit', fields = {}, direct = false) {
  const listeners = {};
  const button = { disabled: true };
  const status = { textContent: '' };
  const attributes = {};
  let resets = 0;
  const form = {
    querySelector: () => button, getAttribute: name => name === 'action' ? endpoint : String(direct),
    addEventListener: (name, callback) => { listeners[name] = callback; }, reportValidity: () => true,
    setAttribute: (name, value) => { attributes[name] = value; }, removeAttribute: name => { delete attributes[name]; },
    reset: () => { resets++; },
  };
  const values = { content_url: 'https://powerplatformtip.com/feed.xml', submitter_name: 'Private name', ...fields };
  vm.runInNewContext(source, {
    document: { querySelector: selector => selector === '[data-submission-form]' ? form : status },
    URL, AbortController, setTimeout, clearTimeout, fetch,
    FormData: class { get(name) { return values[name] ?? null; } },
  });
  return { button, status, attributes, submit: () => listeners.submit({ preventDefault() {} }), resets: () => resets };
}
const accepted = () => ({ ok: true, status: 202, json: async () => ({ accepted: true, status: 'awaiting_review' }) });

test('submission sends JSON, omits private credit and confirms only accepted storage', async () => {
  let request;
  const page = browser(async (url, options) => { request = options; return accepted(); });
  assert.equal(page.button.disabled, false);
  await page.submit();
  const sent = JSON.parse(request.body);
  assert.equal(typeof sent.form_started, 'number');
  delete sent.form_started;
  assert.deepEqual(sent, { content_url: 'https://powerplatformtip.com/feed.xml', website: '' });
  assert.equal(request.credentials, 'omit');
  assert.equal(page.resets(), 1);
  assert.match(page.status.textContent, /submitted for review/);
  assert.equal(page.button.disabled, false);
});

test('explicit consent is sent and repeat clicks cannot create concurrent requests', async () => {
  let release;
  let calls = 0;
  let payload;
  const page = browser(async (url, options) => {
    calls++;
    payload = JSON.parse(options.body);
    await new Promise(resolve => { release = resolve; });
    return accepted();
  }, undefined, { publish_credit: 'yes' });
  const pending = page.submit();
  await page.submit();
  assert.equal(calls, 1);
  assert.equal(page.button.disabled, true);
  assert.equal(page.attributes['aria-busy'], 'true');
  assert.equal(payload.publish_credit, 'yes');
  assert.equal(payload.submitter_name, 'Private name');
  release();
  await pending;
  assert.equal(page.attributes['aria-busy'], undefined);
});

test('missing endpoints and credential-bearing callbacks stay disabled', async () => {
  for (const endpoint of ['', 'http://intake.example.org/', 'https://intake.example.org/?sig=secret', 'https://tenant.logic.azure.com/path', 'https://env.api.powerplatform.com/path']) {
    const page = browser(() => { throw new Error('Should not fetch'); }, endpoint);
    assert.equal(page.button.disabled, true, endpoint);
    await page.submit();
    assert.equal(page.resets(), 0);
    assert.match(page.status.textContent, /Nothing has been sent/);
  }
});

test('failed or unconfirmed responses retain entries and never claim acceptance', async () => {
  const outcomes = [
    async () => { throw new Error('Network failure'); },
    async () => ({ status: 429 }), async () => ({ status: 400 }),
    async () => ({ ok: false, status: 503, json: async () => ({ accepted: false }) }),
    async () => ({ ok: true, status: 200, json: async () => { throw new Error('HTML response'); } }),
    async () => ({ ok: true, status: 202, json: async () => ({ accepted: false }) }),
  ];
  for (const fetch of outcomes) {
    const page = browser(fetch);
    await page.submit();
    assert.equal(page.resets(), 0);
    assert.match(page.status.textContent, /entries are unchanged/);
    assert.doesNotMatch(page.status.textContent, /submitted for review/);
    assert.equal(page.button.disabled, false);
  }
});

test('signed intake callback requires explicit direct mode and valid callback shape', async () => {
  const endpoint = 'https://env.environment.api.powerplatform.com/powerautomate/automations/direct/cu/26/workflows/0123456789abcdef0123456789abcdef/triggers/manual/paths/invoke?api-version=1&sp=%2Ftriggers%2Fmanual%2Frun&sv=1.0&sig=nonsecret-test-value-only';
  assert.equal(browser(accepted, endpoint).button.disabled, true);
  const page = browser(accepted, endpoint, {}, true);
  assert.equal(page.button.disabled, false);
  await page.submit();
  assert.equal(page.resets(), 1);
  for (const invalid of [endpoint.replace('/triggers/manual/paths/invoke', '/other'), endpoint.replace('api.powerplatform.com', 'api.powerplatform.com.evil.org'), endpoint + '&sig=duplicate', endpoint + '&extra=true', endpoint.replace('sig=nonsecret-test-value-only', 'sig=short')]) {
    assert.equal(browser(accepted, invalid, {}, true).button.disabled, true);
  }
});

function turnstilePage(fetch, { siteKey = '0x4AAAAAAGtestsitekey', widget = true } = {}) {
  const listeners = {};
  const button = { disabled: true };
  const box = { widget: true };
  const status = { textContent: '' };
  const calls = { render: 0, reset: 0, options: null };
  const turnstile = { render: (el, options) => { calls.render++; calls.options = options; return 'w1'; }, reset: () => { calls.reset++; } };
  const form = {
    querySelector: selector => (selector === '[data-turnstile-widget]' ? (widget ? box : null) : button),
    getAttribute: name => ({ action: 'https://intake.example.org/submit', 'data-direct-webhook': 'false', 'data-turnstile-sitekey': siteKey })[name] ?? null,
    addEventListener: (name, callback) => { listeners[name] = callback; }, reportValidity: () => true,
    setAttribute() {}, removeAttribute() {}, reset() {},
  };
  let clockCalls = 0;
  vm.runInNewContext(source, {
    window: { turnstile }, document: { querySelector: selector => selector === '[data-submission-form]' ? form : status },
    URL, AbortController, setTimeout, clearTimeout, fetch, Date: { now: () => (clockCalls++ === 0 ? 0 : 5000) },
    FormData: class { get(name) { return ({ content_url: 'https://powerplatformtip.com/feed.xml' })[name] ?? null; } },
  });
  return { status, calls, submit: () => listeners.submit({ preventDefault() {} }), solve: token => calls.options.callback(token), expire: () => calls.options['expired-callback']() };
}

test('turnstile: without a solved check nothing is sent', async () => {
  let sent = 0;
  const page = turnstilePage(async () => { sent++; return accepted(); });
  assert.equal(page.calls.render, 1);
  assert.equal(page.calls.options.sitekey, '0x4AAAAAAGtestsitekey');
  await page.submit();
  assert.equal(sent, 0);
  assert.match(page.status.textContent, /security check/);
  page.solve('tok-1');
  page.expire();
  await page.submit();
  assert.equal(sent, 0);
});

test('turnstile: token is sent once and the widget is reset after every attempt', async () => {
  const bodies = [];
  const page = turnstilePage(async (url, options) => { bodies.push(JSON.parse(options.body)); return { ok: false, status: 400, json: async () => ({ accepted: false, error: 'turnstile_invalid' }) }; });
  page.solve('tok-1');
  await page.submit();
  assert.equal(bodies[0].turnstile, 'tok-1');
  assert.equal(page.calls.reset, 1);
  assert.match(page.status.textContent, /security check has expired/);
  await page.submit();
  assert.equal(bodies.length, 1);
});

test('turnstile: invalid or missing site key keeps the previous form', async () => {
  for (const siteKey of ['', 'false', 'not-a-key']) {
    let body;
    const page = turnstilePage(async (url, options) => { body = JSON.parse(options.body); return accepted(); }, { siteKey });
    assert.equal(page.calls.render, 0);
    await page.submit();
    assert.equal(body.turnstile, undefined);
  }
});
