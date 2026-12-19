---
title: 'Power Pages near real-time data refresh: approvals visible in 15 to 20 seconds'
description: Microsoft announced on December 17, 2026 that Power Pages typically clears
  its cached result within 15 to 20 seconds once Dataverse saves a change, if change
  tracking is enabled on the table.
date: '2026-12-19T07:31:09Z'
author: news_editorial
lang: en
toc: false
tags:
- power-apps
- dataverse
content_type: curated_summary
curation_id: b071d0b2c73d996557724a41
image:
  path: "/assets/img/curated/b071d0b2c73d996557724a41.png"
  alt: 'News card: Power Pages now clears its cache within 15 to 20 seconds once Dataverse
    saves a change.'
permalink: "/en/posts/power-pages-near-real-time-data-refresh-approvals-visible-in-15-to-20-b071d0b2/"
translation_url: "/de/posts/power-pages-near-real-time-data-refresh-approvals-visible-in-15-to-20-b071d0b2/"
source_url: https://flowaltdelete.ca/2026/12/18/chatgpt-skydive-ai-weekly-december-18-2026/
source_site_url: https://flowaltdelete.ca/
source_title: 'AI Weekly: How quickly does a Power Pages approval show up?'
source_name: Flow Alt Delete
source_language: en
source_language_name: English
source_author: Josh Cook
source_published_at: '2026-12-18'
source_type: article
faq:
- question: How fast does Power Pages show an approval after it is saved in a model-driven
    app?
  answer: With change tracking enabled, the cache is typically cleared within 15 to
    20 seconds after the Dataverse save. Before this change, updates could sit behind
    a cache with a 15-minute refresh window.
- question: Do I need to enable change tracking for faster Power Pages data refresh?
  answer: Yes. The Dataverse table your site reads must have change tracking enabled,
    and once you switch it on you cannot turn it off again.
- question: How do I send Power Pages server activity to Application Insights?
  answer: Use the preview that sends server request times, dependencies and exceptions
    to your own Azure Application Insights resource, which helps when data is fresh
    but pages still respond slowly.
---

## TL;DR

According to the source of 2026-12-18, Microsoft announced on December 17 that Power Pages typically clears its cached result within 15 to 20 seconds once Dataverse saves a change, instead of a 15-minute cache window. The table needs change tracking enabled, open pages still need a refresh, and busy tables can take longer.

## Why it matters

- Makers: Enable change tracking on the Dataverse table your Power Pages site reads and test one approval end to end, since the setting cannot be turned off again.
- Admins/IT: For pages with fresh data that still load slowly, use the preview that sends server request times, dependencies and exceptions to your own Azure Application Insights resource.
