---
title: Handle locked SharePoint files in Power Automate with Do Until
description: A Power Automate pattern retries SharePoint metadata updates after a
  file lock, checking for status 423 before continuing.
date: '2027-01-01T05:01:02Z'
author: news_editorial
lang: en
toc: false
tags:
- power-automate
- connectors
content_type: curated_summary
curation_id: 798bf816d64240cb0f597e00
image:
  path: "/assets/img/curated/798bf816d64240cb0f597e00.png"
  alt: 'News card: Power Automate can retry SharePoint metadata updates while a file
    is locked.'
permalink: "/en/posts/handle-locked-sharepoint-files-in-power-automate-with-do-until-798bf816/"
translation_url: "/de/posts/handle-locked-sharepoint-files-in-power-automate-with-do-until-798bf816/"
source_url: https://veronicageek.com/2026/powerautomate-error-filename-is-locked/
source_site_url: https://veronicageek.com/
source_title: 'Power Automate Error: FileName is locked for shared use by'
source_name: Veronique's Blog
source_language: en
source_language_name: English
source_author: Veronique Lengelle
source_published_at: '2026-12-31'
source_type: article
faq:
- question: How can Power Automate retry a SharePoint metadata update after a file
    lock?
  answer: Use a Boolean variable in a Do Until loop, retry the SharePoint update,
    and delay one minute between attempts until the lock clears.
- question: What does SharePoint status 423 mean in this Power Automate pattern?
  answer: Status 423 indicates that the file remains locked, so the flow keeps the
    lock variable true and tries the update again.
- question: Why can a SharePoint file stay locked after Power Automate finishes writing
    it?
  answer: SharePoint can still treat the file as being in co-authoring mode, making
    a metadata change behave like an edit.
animation:
  video: /assets/img/animations/798bf816d64240cb0f597e00-en.mp4
  poster: /assets/img/animations/798bf816d64240cb0f597e00-en.poster.webp
  width: 800
  height: 450
  alt: "A Power Automate flow sets a Boolean lock variable, retries a SharePoint metadata update in Do Until, checks for status 423, and waits one minute before trying again until the lock clears."
---

## TL;DR

A Power Automate flow can use a Boolean variable and a Do Until loop to retry a SharePoint metadata update when a file returns status 423. The pattern uses a 30-minute timeout, one-minute delays, and Configure After settings for successful and failed actions.

## Why it matters

- Makers: Add a Boolean lock variable and a Do Until loop around the SharePoint metadata update, because file co-authoring can continue after flow actions finish.
- Makers: Check for status 423, wait one minute between attempts, and configure the variable update after both success and failure so the loop can continue until the lock clears.
- Admins/IT: Watch for connector timing limitations and the configured 30-minute loop timeout when flows process recently created files.
