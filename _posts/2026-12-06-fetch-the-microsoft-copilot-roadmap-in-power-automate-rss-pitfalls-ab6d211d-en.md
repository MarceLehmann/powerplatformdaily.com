---
title: 'Fetch the Microsoft Copilot Roadmap in Power Automate: RSS pitfalls and the
  cleaner REST API'
description: According to a 2026-12-06 how-to, the Microsoft Copilot Roadmap RSS crams
  all classifications into categories, while its REST API returns products and status
  as separate fields.
date: '2026-12-06T13:23:57Z'
author: news_editorial
lang: en
toc: false
tags:
- power-automate
- roadmap
content_type: curated_summary
curation_id: ab6d211dd9e7053d501261eb
image:
  path: "/assets/img/curated/ab6d211dd9e7053d501261eb.png"
  alt: 'News card: Power Automate can pull the Microsoft Copilot Roadmap from a REST
    API, skipping messy RSS categories.'
permalink: "/en/posts/fetch-the-microsoft-copilot-roadmap-in-power-automate-rss-pitfalls-ab6d211d/"
translation_url: "/de/posts/fetch-the-microsoft-copilot-roadmap-in-power-automate-rss-pitfalls-ab6d211d/"
source_url: https://flali.hatenablog.com/entry/MicrosoftCopilotRoadmapRSS
source_site_url: https://flali.hatenablog.com/
source_title: "【Power Automate】Microsoft Copilot Roadmap の RSS を取得してみる"
source_name: ふらりのメモ書き
source_language: ja
source_language_name: ja
source_author: flali
source_published_at: '2026-12-06'
source_type: article
faq:
- question: Is there a REST API for the Microsoft 365 release communications roadmap?
  answer: Yes, the source used the releasecommunications v2 m365 endpoint, which returns
    cloudInstances, platforms, releaseRings, products and status as separate fields.
- question: How do I split the categories field in the Copilot Roadmap RSS feed?
  answer: You would need a prebuilt product list to decompose it, which the author
    calls nearly unmaintainable, so the REST API is the better route.
- question: What happened to the Power Platform release plans?
  answer: Per the source of 2026-12-06, they ended and the feature information moved
    to the Microsoft Copilot Roadmap, formerly the AI at Work roadmap.
---

## TL;DR

Per the source of 2026-12-06, the retired Dynamics 365 and Power Platform release plans now live in the Microsoft Copilot Roadmap. Its RSS feed works in Power Automate but squeezes status, platform and product into one categories field. The author&\#39;s REST API alternative returns cloudInstances, platforms, releaseRings, products and status as separate fields, making parsing far simpler.

## Why it matters

- Makers: Build the roadmap pull in Power Automate with the releasecommunications REST API instead of the RSS action, because fields like products, status and platforms arrive separately and will not break every time Microsoft renames a product.
- Admins/IT: Plan for the retirement of the Dynamics 365 and Power Platform release plans and point anyone tracking upcoming features at the Microsoft Copilot Roadmap feed.
