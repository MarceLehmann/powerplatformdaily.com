---
title: 'Error handling in Power Apps: IfError, IsError and form events explained'
description: Stefan Riedel shows how IfError, IsError and IsBlankOrError catch failures
  in Power Apps, how OnSuccess and OnFailure handle form submits, and why cleanup
  matters without transactions.
date: '2026-12-04T01:39:36Z'
author: news_editorial
lang: en
toc: false
tags:
- power-apps
- connectors
content_type: curated_summary
curation_id: '09881e63223da21514ca8a3e'
image:
  path: "/assets/img/curated/09881e63223da21514ca8a3e.png"
  alt: 'News card: Power Apps has no built-in transactions, so every Patch and connector
    call needs its own error handling.'
permalink: "/en/posts/error-handling-in-power-apps-iferror-iserror-and-form-events-explained-09881e63/"
translation_url: "/de/posts/error-handling-in-power-apps-iferror-iserror-and-form-events-explained-09881e63/"
source_url: https://www.mvptreff.de/2026/12/04/fehlerbehandlung-in-power-apps/
source_site_url: https://www.mvptreff.de/
source_title: Fehlerbehandlung in Power Apps
source_name: MVPTreff
source_language: de
source_language_name: Deutsch
source_author: Stefan Riedel
source_published_at: '2026-12-04'
source_type: article
faq:
- question: How do I use IfError in Power Apps?
  answer: When the expression passed to IfError fails, the second parameter runs,
    so a variable can fall back to Blank and be checked in the following code.
- question: How do OnSuccess and OnFailure work in Power Apps forms?
  answer: 'They fire after SubmitForm: OnSuccess runs follow-up actions when the submit
    succeeds, and OnFailure holds cleanup code when the data source rejects it.'
- question: Does Power Fx support transactions for multiple Patch calls?
  answer: No, the source states Power Fx has no transactions, so makers must clean
    up earlier writes themselves, for example using LastSubmit to find records to
    delete.
animation:
  video: /assets/img/animations/09881e63223da21514ca8a3e-en.mp4
  poster: /assets/img/animations/09881e63223da21514ca8a3e-en.poster.webp
  width: 800
  height: 450
  alt: "A four step sequence shows Power Apps error handling: wrap Patch or connector calls, submit a form, run OnSuccess or OnFailure, then use stored results or LastSubmit to clean up failed writes."
---

## TL;DR

Stefan Riedel shows how Power Apps makers can handle errors with IfError, IsError and IsBlankOrError, wrap Patch and connector calls, and use the OnSuccess and OnFailure form events. Because Power Fx has no transactions, he recommends sequencing writes, storing results in variables, using LastSubmit to find records, and cleaning up data when a step fails.

## Why it matters

- Makers: Wrap Patch and connector calls in IfError or IsError, use OnSuccess and OnFailure, and store results or use LastSubmit so failed multi-step writes can be cleaned up.
- Leadership/Business: Even a small app can grow into one of the company&\#39;s most important tools, and a failed write can leave data inconsistent, so treat error handling as mandatory in every app, however small.
