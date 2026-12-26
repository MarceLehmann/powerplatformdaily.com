---
title: Managed Identity for Power Automate custom connectors
description: According to the source dated December 25, 2026, custom connectors can
  use Managed Identity instead of embedded client secrets, with a proxy pattern for
  delegated authentication.
date: '2026-12-26T05:00:37Z'
author: news_editorial
lang: en
toc: false
tags:
- power-automate
- connectors
- licensing
content_type: curated_summary
curation_id: 53e5a62dc903d7a19bd9ccc7
image:
  path: "/assets/img/curated/53e5a62dc903d7a19bd9ccc7.png"
  alt: 'News card: Power Automate custom connectors can use Managed Identity instead
    of embedded client secrets.'
permalink: "/en/posts/managed-identity-for-power-automate-custom-connectors-53e5a62d/"
translation_url: "/de/posts/managed-identity-for-power-automate-custom-connectors-53e5a62d/"
source_url: https://hajekj.net/2026/12/25/lets-talk-managed-identity-in-power-automate-connectors/
source_site_url: https://hajekj.net/
source_title: Let’s talk Managed Identity in Power Automate Connectors
source_name: Honza's Blarg
source_language: en
source_language_name: English
source_author: Jan Hajek
source_published_at: '2026-12-25'
source_updated_at: '2026-12-25'
source_type: article
faq:
- question: How does Managed Identity work for Power Automate custom connectors?
  answer: According to the source dated December 25, 2026, the connector uses an environment-issued
    token as a client assertion instead of an embedded secret.
- question: Why use flexible federated credentials with Power Automate connectors?
  answer: The source describes flexible credentials as a preview that can use subject
    wildcards, reducing repeated trust entries when connectors move across environments.
- question: How does the custom connector authentication proxy protect delegated flows?
  answer: It validates the Managed Identity token, permits selected grant types, and
    substitutes its own certificate or managed identity before forwarding the request.
animation:
  video: /assets/img/animations/53e5a62dc903d7a19bd9ccc7-en.mp4
  poster: /assets/img/animations/53e5a62dc903d7a19bd9ccc7-en.poster.webp
  width: 800
  height: 450
  alt: "Three stages show a delegated authentication proxy flow: validate the Managed Identity token, allow selected grant types, then replace the assertion before forwarding the request."
---

## TL;DR

According to the source dated December 25, 2026, Power Automate custom connectors support Managed Identity as an alternative to embedded client secrets. The walkthrough explains environment-specific connector identifiers, federated credential issuers, the 20-credential limit, preview flexible credentials, and a proxy pattern for delegated authentication.

## Why it matters

- Makers: Follow the described Managed Identity setup and validate the connector identifier in every environment, because it becomes part of the federated credential subject claim.
- Admins/IT: Treat flexible credentials as a preview and account for tenant-specific issuers and the limit of 20 federated credentials. The described proxy keeps third-party environments from receiving sensitive keys.
