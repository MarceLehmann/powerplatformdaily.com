---
title: 'Power Apps ResetForm function: 6 practical examples for Cancel, Unsaved and
  OnReset'
description: ResetForm restores every field of a Power Apps Edit form to its saved
  values. Six tested examples cover Cancel buttons, Unsaved, OnReset, SubmitForm and
  a discard prompt.
date: '2026-12-01T19:25:40Z'
author: news_editorial
lang: en
toc: false
tags:
- power-apps
content_type: curated_summary
curation_id: c2d646d2e7ca3123919a02e9
image:
  path: "/assets/img/curated/c2d646d2e7ca3123919a02e9.png"
  alt: 'News card: The ResetForm function puts every field of a Power Apps form back
    to its saved values in one line.'
permalink: "/en/posts/power-apps-resetform-function-6-practical-examples-for-cancel-unsaved-c2d646d2/"
translation_url: "/de/posts/power-apps-resetform-function-6-practical-examples-for-cancel-unsaved-c2d646d2/"
source_url: https://www.spguides.com/power-apps-resetform-function/
source_site_url: https://www.spguides.com/
source_title: Power Apps ResetForm Function (6 Practical Examples)
source_name: SPGuides
source_language: en
source_language_name: English
source_author: Bijay Kumar
source_published_at: '2026-12-01'
source_type: article
faq:
- question: How do I clear user edits from a Power Apps form when Cancel is clicked?
  answer: Run ResetForm(FormName) from a behavior property such as OnSelect. Every
    card returns to its Default value and the form's Unsaved flag turns false.
- question: Why does a Power Apps form in New mode switch to Edit mode after ResetForm?
  answer: ResetForm switches a form in New mode to Edit mode by design. Chain NewForm
    after ResetForm to stay on a blank new-item form.
- question: Why does Power Apps say controls within a form can only be reset from
    within the same form?
  answer: That error appears when Reset is called on a control inside a form from
    outside it. Use ResetForm for the whole form or place Reset inside the form template.
animation:
  video: /assets/img/animations/c2d646d2e7ca3123919a02e9-en.mp4
  poster: /assets/img/animations/c2d646d2e7ca3123919a02e9-en.poster.webp
  width: 800
  height: 450
  alt: "A Power Apps form flow shows Cancel triggering ResetForm, fields returning to saved values, Unsaved turning false, and NewForm being chained to stay on a blank new item form."
---

## TL;DR

Published on 2026-12-01, this SPGuides tutorial explains the Power Apps ResetForm function, which puts every field of an Edit form back to its saved values with one call. Six examples tested on a SharePoint list show a Cancel button, Cancel enabled only while Unsaved is true, OnReset notifications, a reset after SubmitForm, chaining NewForm for new items, and a discard prompt.

## Why it matters

- Makers: Add ResetForm to the Cancel button&\#39;s OnSelect and to OnSuccess after SubmitForm, use the Unsaved property to enable Cancel only after changes, and chain NewForm after ResetForm because a new form otherwise flips to Edit mode.
- Makers: Keep OnReset quiet when you reset after saving so its Notify does not replace the success banner, and use ResetForm for whole forms because Reset on a control inside a form fails when called from outside.
