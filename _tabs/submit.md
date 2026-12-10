---
layout: page
title: Submit content
icon: fas fa-paper-plane
order: 6
permalink: /submit/
description: "Suggest a Power Platform product-news blog or article for review and possible publication."
---

Suggest an article, blog, YouTube video or podcast episode about Copilot Studio, Power Apps, Power Automate, Power BI or Microsoft Fabric product news. We publish short summaries after review, credit the original author and link back to the original. Governance, security and compliance content belongs on our sister site, [Power Platform Governance](https://powerplatformgovernance.com/submit/).

{% assign submission_endpoint = site.data.submission.endpoint | default: '' | strip %}
{% if submission_endpoint == '' %}
<p class="prompt-info">Submissions are not open yet. Please check back soon.</p>
{% endif %}

<form class="submission-form" method="post" action="{{ submission_endpoint | escape }}" data-submission-form data-direct-webhook="{{ site.data.submission.direct_webhook | default: false }}"{% if site.data.submission.turnstile_sitekey != '' and site.data.submission.turnstile_sitekey %} data-turnstile-sitekey="{{ site.data.submission.turnstile_sitekey | escape }}"{% endif %}>
  <p>
    <label for="content-url">Article, blog, RSS, YouTube or podcast URL</label>
    <input id="content-url" name="content_url" type="url" pattern="https://.+" maxlength="2048" placeholder="https://" required>
  </p>

  <details class="submission-credit">
    <summary>Add your name and LinkedIn profile <span>(optional)</span></summary>
    <div class="submission-fields">
      <p><label for="submitter-name">Your name</label><input id="submitter-name" name="submitter_name" type="text" autocomplete="name" maxlength="100"></p>
      <p><label for="submitter-linkedin">LinkedIn profile</label><input id="submitter-linkedin" name="submitter_linkedin" type="url" pattern="https://(www\.)?linkedin\.com/in/.+" title="Use a LinkedIn profile URL starting with https://www.linkedin.com/in/" placeholder="https://www.linkedin.com/in/" maxlength="2048"></p>
    </div>
    <p class="submission-consent"><label><input name="publish_credit" type="checkbox" value="yes"> I agree to have my name and LinkedIn profile published with this suggestion.</label></p>
  </details>
  <p class="submission-privacy">If you add your name or LinkedIn profile, it is used only to review your suggestion and, if you agree above, to credit you. See the <a href="{{ '/privacy/' | relative_url }}">privacy policy</a>.</p>

  <div class="visually-hidden" aria-hidden="true">
    <label for="submission-website">Website</label>
    <input id="submission-website" name="website" type="text" tabindex="-1" autocomplete="off">
  </div>
  {% if site.data.submission.turnstile_sitekey != '' and site.data.submission.turnstile_sitekey %}<div class="submission-turnstile" data-turnstile-widget></div>
  <p class="submission-privacy">This form is protected by Cloudflare Turnstile against spam. See the <a href="{{ '/privacy/' | relative_url }}#cloudflare-turnstile-spam-protection-for-the-submission-form">privacy policy</a>.</p>{% endif %}
  <button class="submission-submit" type="submit" disabled><i class="fas fa-paper-plane" aria-hidden="true"></i> Send for review</button>
  <p class="submission-status" data-submission-status aria-live="polite"></p>
</form>

<script src="{{ '/assets/js/submission.js' | relative_url }}" defer></script>
