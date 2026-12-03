---
title: 'Dataverse Formula Columns vs Calculated Columns: Which to Choose'
description: A practical comparison of Dataverse Formula Columns and Calculated Columns,
  covering expression model, supported data types, dependency limits, security and
  plug-in availability.
date: '2026-12-03T13:28:42Z'
author: news_editorial
lang: en
toc: false
tags:
- dataverse
- power-apps
- connectors
- roadmap
content_type: curated_summary
curation_id: 607847df7767a79d28fd054a
image:
  path: "/assets/img/curated/607847df7767a79d28fd054a.png"
  alt: 'News card: Power Fx formulas or the calculated column designer? Both are read-only
    and evaluated at retrieval time.'
permalink: "/en/posts/dataverse-formula-columns-vs-calculated-columns-which-to-choose-607847df/"
translation_url: "/de/posts/dataverse-formula-columns-vs-calculated-columns-which-to-choose-607847df/"
source_url: https://softchief.com/dataverse-formula-columns-vs-calculated-columns/
source_site_url: https://softchief.com/
source_title: 'Dataverse Formula Columns vs Calculated Columns: How to Choose the
  Right Business Logic Approach'
source_name: Softchief Technologies
source_language: en
source_language_name: English
source_author: Softchief Author
source_published_at: '2026-12-03'
source_type: article
faq:
- question: Why can a Formula Column not output a Currency value in Dataverse?
  answer: According to the source of 2026-12-03, Currency is not currently supported
    as a formula-column data type. Use a Calculated Column when a Currency result
    is required.
- question: Are Dataverse Formula Columns available in the plug-in retrieve pipeline?
  answer: No. The source states Formula Column values are not available as calculated
    values in the retrieve plug-in pipeline, while Calculated Column values are.
- question: What are the dependency limits for Dataverse formula and calculated columns?
  answer: The source says Formula Columns have a maximum dependency depth of 10 and
    a 1,000 character expression limit, while Calculated Columns have a maximum chain
    of five.
---

## TL;DR

Dataverse Formula Columns use Power Fx and support If, Switch, DateAdd and similar scalar functions, while Calculated Columns use a condition-and-action designer with parent-table references. According to the source of 2026-12-03, Formula Columns do not currently support Currency as an output type and are not available in the retrieve plug-in pipeline, where only Calculated Column values appear. Both are read-only and calculated in real time when retrieved, unlike Rollup columns.

## Why it matters

- Makers: pick a Formula Column when you need Power Fx logic, but check supported data types first, since Currency output is not currently available there.
- Admins/IT: review column and source-column security for derived values, because the source notes these are evaluated with a system user account and can expose data indirectly.
- BI/Data teams: test derived columns under realistic record volumes, and note the source&\#39;s stated limits of 10 dependency levels and 1,000 characters for formulas, and a five-column chain for calculated columns.
- Leadership/Business: choose Calculated Columns when a plug-in integration needs the derived value, since Formula Column values are not available in the retrieve plug-in pipeline.
