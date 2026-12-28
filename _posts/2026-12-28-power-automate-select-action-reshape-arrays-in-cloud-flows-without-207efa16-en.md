---
title: 'Power Automate Select action: reshape arrays in cloud flows without touching
  source systems'
description: 'A walkthrough of the Select data operation in Power Automate: rename
  fields, drop Salesforce and SharePoint system columns, and reshape arrays inside
  the flow.'
date: '2026-12-28T19:31:03Z'
author: news_editorial
lang: en
toc: false
tags:
- power-automate
content_type: curated_summary
curation_id: 207efa1654d00a7a644a756a
image:
  path: "/assets/img/curated/207efa1654d00a7a644a756a.png"
  alt: 'News card: Power Automate''s Select action reshapes arrays in your flow: rename
    fields, drop unneeded columns, leave source systems untouched.'
permalink: "/en/posts/power-automate-select-action-reshape-arrays-in-cloud-flows-without-207efa16/"
translation_url: "/de/posts/power-automate-select-action-reshape-arrays-in-cloud-flows-without-207efa16/"
source_url: https://charleslakes.com/2026/12/28/power-automate-cloud-flows-data-operations-array-transformation-w-select-action/
source_site_url: https://charleslakes.com/
source_title: 'Power Automate: Cloud Flows & Data Operations | Array Transformation
  w/ “Select” Action'
source_name: charleslakes.com
source_language: en
source_language_name: English
source_author: Charles
source_published_at: '2026-12-28'
source_type: article
faq:
- question: How do I rename columns in a Power Automate Select action?
  answer: In the Select action, type your preferred field name on the left and map
    the original value on the right, applying Power Automate functions if needed.
- question: Does the Power Automate Select action change data in the source system?
  answer: No. Select only transforms the array inside your flow, so the source system's
    data and structure remain untouched.
- question: Does the Select action include columns I do not map in Power Automate?
  answer: No. Only columns you explicitly specify enter the new array, so anything
    you leave out, including system fields, is gone from the output.
---

## TL;DR

Because separate teams built the Salesforce and SharePoint Online models, column names are inconsistent and system fields like author, editor and etag clutter the datasets; two Select actions under Data Operations reshape each array inside the flow, delivering custom field names, cleanup via Power Automate functions and only the columns explicitly mapped.

## Why it matters

- Makers: when raw arrays arrive poorly labeled or over-populated with system fields, add a Select action per dataset under Data Operations to set preferred field names, run Power Automate functions during assignment, and keep only explicitly mapped columns, all without impacting the source systems.
- Leadership/Business: uncoordinated teams built the Salesforce and SharePoint models separately and column names ended up inconsistent; agree naming conventions across teams before build to spare makers normalization work in flows.
