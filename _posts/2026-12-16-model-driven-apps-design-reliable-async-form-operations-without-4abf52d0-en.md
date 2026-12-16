---
title: 'Model-driven apps: design reliable async form operations without blocking
  user workflows'
description: Model-driven apps can wait for JavaScript promises during OnSave. Enable
  the Async OnSave handler, handle the 10-second timeout and move independent work
  to background processing.
date: '2026-12-16T13:30:29Z'
author: news_editorial
lang: en
toc: false
tags:
- power-apps
- dataverse
- power-automate
content_type: curated_summary
curation_id: 4abf52d06bfbc5dcb082eca3
image:
  path: "/assets/img/curated/4abf52d06bfbc5dcb082eca3.png"
  alt: 'News card: Async OnSave lets model-driven app forms wait for validation promises
    without blocking the user.'
permalink: "/en/posts/model-driven-apps-design-reliable-async-form-operations-without-4abf52d0/"
translation_url: "/de/posts/model-driven-apps-design-reliable-async-form-operations-without-4abf52d0/"
source_url: https://softchief.com/model-driven-apps-async-form-operations/
source_site_url: https://softchief.com/
source_title: 'Model-Driven Apps: How to Design Reliable Asynchronous Form Operations
  Without Blocking User Workflows'
source_name: Softchief Technologies
source_language: en
source_language_name: English
source_published_at: '2026-12-16'
source_type: article
faq:
- question: Where do I turn on the Async OnSave handler for a model-driven app?
  answer: Edit the app in the maker portal, open its Settings, go to Features and
    switch on the Async OnSave handler.
- question: How long does a model-driven app wait for a promise from an async OnSave
    handler?
  answer: The platform waits up to 10 seconds per returned promise by default. The
    disableAsyncTimeout method on the event args removes that limit for a handler.
- question: Does OnChange in a model-driven app wait for a returned promise like OnSave
    does?
  answer: No, OnChange does not wait for returned promises. Start the operation, handle
    its errors and check the field value before applying results to the form.
animation:
  video: /assets/img/animations/4abf52d06bfbc5dcb082eca3-en.mp4
  poster: /assets/img/animations/4abf52d06bfbc5dcb082eca3-en.poster.webp
  width: 800
  height: 450
  alt: "A four step flow shows where to enable Async OnSave in app settings, return a promise from the handler, stop saves on validation errors, and handle the timeout or move independent work to background processing."
---

## TL;DR

Power Apps model-driven apps support asynchronous OnSave handlers that wait for JavaScript promises before completing a save. Enable the Async OnSave handler in app settings, return a promise from the handler, and use preventDefaultOnError() to cancel saves that fail validation. Each promise has a default 10-second timeout; disableAsyncTimeout() removes it. OnChange does not wait for promises.

## Why it matters

- Makers: Enable the Async OnSave handler in app settings, return a promise from the handler and call preventDefaultOnError() so failed validation stops the save.
- Makers: Keep each promise within the default 10-second timeout or call disableAsyncTimeout() before any await, and move work that is independent of saving to Power Automate, plug-ins or backend services.
- Admins/IT: Set up monitoring, error logging and operational alerts for background processing, since failures outside the form no longer surface to users.
