(() => {
  const form = document.querySelector('[data-submission-form]');
  const status = document.querySelector('[data-submission-status]');
  if (!form || !status) return;

  const openedAt = Date.now();
  const button = form.querySelector('button[type="submit"]');
  const endpoint = form.getAttribute('action').trim();
  let configured = false;
  let sending = false;
  try {
    const url = new URL(endpoint);
    const flowHost = /(?:^|\.)(?:logic\.azure\.com|api\.powerplatform\.com|flow\.microsoft\.com)$/i.test(url.hostname);
    const directAllowed = form.getAttribute('data-direct-webhook') === 'true' && flowHost &&
      /\/workflows\/[a-f0-9]{32}\/triggers\/manual\/paths\/invoke$/i.test(url.pathname) &&
      ['api-version', 'sp', 'sv', 'sig'].every(key => url.searchParams.getAll(key).length === 1) &&
      [...url.searchParams.keys()].length === 4 && url.searchParams.get('sig').length >= 20;
    configured = url.protocol === 'https:' && !url.username && !url.password && !url.hash &&
      (!url.port || url.port === '443') && (directAllowed || (!flowHost && !url.search));
  } catch {}
  button.disabled = !configured;

  // Cloudflare Turnstile (only when the build set a site key). The token is single use: reset after every attempt.
  const siteKey = (form.getAttribute('data-turnstile-sitekey') || '').trim();
  const turnstileOn = configured && /^0x[0-9A-Za-z_-]{10,64}$/.test(siteKey);
  let turnstileToken = '';
  let turnstileWidget = null;
  const renderTurnstile = () => {
    const box = form.querySelector('[data-turnstile-widget]');
    if (!box || !window.turnstile || turnstileWidget !== null) return;
    turnstileWidget = window.turnstile.render(box, {
      sitekey: siteKey, action: 'submit', theme: 'auto',
      callback: token => { turnstileToken = token; },
      'expired-callback': () => { turnstileToken = ''; },
      'error-callback': () => { turnstileToken = ''; },
    });
  };
  const resetTurnstile = () => {
    turnstileToken = '';
    if (turnstileWidget !== null && window.turnstile) window.turnstile.reset(turnstileWidget);
  };
  if (turnstileOn) {
    if (window.turnstile) renderTurnstile();
    else {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.onload = renderTurnstile;
      script.onerror = () => { status.textContent = 'The security check could not be loaded. Please reload the page or allow challenges.cloudflare.com.'; };
      document.head.appendChild(script);
    }
  }

  form.addEventListener('invalid', event => {
    const details = event.target.closest('details');
    if (details) details.open = true;
  }, true);

  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (sending) return;
    if (!configured) {
      status.textContent = 'Submissions are not open yet. Nothing has been sent.';
      return;
    }
    if (!form.reportValidity()) return;
    if (turnstileOn && !turnstileToken) {
      status.textContent = 'Please complete the security check above the button. Your entries are unchanged.';
      return;
    }
    const values = new FormData(form);
    const payload = { content_url: values.get('content_url').trim(), website: values.get('website') || '', form_started: openedAt };
    if (values.get('publish_credit') === 'yes') {
      payload.publish_credit = 'yes';
      payload.submitter_name = (values.get('submitter_name') || '').trim();
      payload.submitter_linkedin = (values.get('submitter_linkedin') || '').trim();
    }
    if (turnstileOn) payload.turnstile = turnstileToken;
    sending = true;
    button.disabled = true;
    form.setAttribute('aria-busy', 'true');
    status.textContent = 'Sending for review...';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch(endpoint, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload),
        mode: 'cors', credentials: 'omit', referrerPolicy: 'no-referrer', cache: 'no-store', signal: controller.signal,
      });
      if (response.status === 429) {
        status.textContent = 'Too many submissions. Please try again later. Your entries are unchanged.';
        return;
      }
      if (response.status === 400) {
        const problem = turnstileOn ? await response.json().catch(() => ({})) : {};
        if (problem && problem.error === 'turnstile_invalid') {
          status.textContent = 'The security check has expired. Please complete it again and resend. Your entries are unchanged.';
          return;
        }
        status.textContent = 'Please check the HTTPS article URL and optional LinkedIn profile. Your entries are unchanged.';
        return;
      }
      const result = await response.json();
      if (!response.ok || result.accepted !== true || result.status !== 'awaiting_review') throw new Error('Unconfirmed submission');
      form.reset();
      status.textContent = 'Your suggestion has been submitted for review. Nothing has been published.';
    } catch {
      status.textContent = 'We could not confirm your submission. Your entries are unchanged. Please try again.';
    } finally {
      clearTimeout(timeout);
      if (turnstileOn) resetTurnstile();
      sending = false;
      button.disabled = false;
      form.removeAttribute('aria-busy');
    }
  });
})();