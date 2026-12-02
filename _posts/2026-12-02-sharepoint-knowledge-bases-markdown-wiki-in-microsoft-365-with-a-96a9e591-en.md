---
title: 'SharePoint knowledge bases: Markdown wiki in Microsoft 365 with a Power Automate
  angle'
description: 'Sven Sieverding presents the new SharePoint knowledge bases: Markdown
  in document libraries, a browser editor, import and Copilot start, plus a Power
  Automate example for meeting minutes.'
date: '2026-12-02T13:37:01Z'
author: news_editorial
lang: en
toc: false
tags:
- power-automate
- connectors
content_type: curated_summary
curation_id: 96a9e591c9fd1495df4d3f79
image:
  path: "/assets/img/curated/96a9e591c9fd1495df4d3f79.png"
  alt: 'News card: SharePoint knowledge bases store Markdown in a document library,
    so Power Automate can write the wiki directly.'
permalink: "/en/posts/sharepoint-knowledge-bases-markdown-wiki-in-microsoft-365-with-a-96a9e591/"
translation_url: "/de/posts/sharepoint-knowledge-bases-markdown-wiki-in-microsoft-365-with-a-96a9e591/"
source_url: https://www.mvptreff.de/2026/12/02/sharepoint-wissensdatenbanken-wiki/
source_site_url: https://www.mvptreff.de/
source_title: SharePoint Wissensdatenbanken bieten modernes Wiki direkt in Microsoft
  365
source_name: MVPTreff
source_language: de
source_language_name: Deutsch
source_author: Sven Sieverding
source_published_at: '2026-12-02'
source_type: article
faq:
- question: How do I create a knowledge base in SharePoint?
  answer: Use the New menu on a SharePoint site, choose Knowledge base, then start
    empty, import Markdown, Confluence or classic wiki content, or let Copilot create
    a structure.
- question: Can Power Automate file meeting minutes into a SharePoint knowledge base
    automatically?
  answer: Yes, the source sketches a flow that uses the Create file action after a
    meeting ends to store a Markdown file in the library, for example under a minutes
    article.
- question: Why is Microsoft Loop a poor choice for a long-term knowledge base?
  answer: Loop files use a complex format, are hard to migrate, and can live in varying
    places such as OneDrive or SharePoint Embedded, which complicates long-term management.
animation:
  video: /assets/img/animations/96a9e591c9fd1495df4d3f79-en.mp4
  poster: /assets/img/animations/96a9e591c9fd1495df4d3f79-en.poster.webp
  width: 800
  height: 450
  alt: "Sequence shows creating a SharePoint knowledge base from the New menu, choosing Knowledge base, then starting empty, importing content, or using Copilot to create a structure."
---

## TL;DR

According to the source of 2026-12-02, the new SharePoint knowledge bases are document libraries storing Markdown files behind a simple browser editor. Unlike Microsoft Loop, they keep content in an open, machine-readable format at one central place. A Power Automate flow can file minutes via the Create file action; check your tenant&\#39;s New menu for availability.

## Why it matters

- Makers: Check whether the Knowledge base entry shows up in your SharePoint site&\#39;s New menu and file minutes via the Create file action as Markdown, since Loop files are barely writable from flows.
- Admins/IT: Track where Loop content actually lives, because workspaces resting on a departed person&\#39;s OneDrive can lose knowledge, while knowledge bases sit centrally in SharePoint.
- Leadership/Business: Fix format and storage location early for knowledge meant to last years, since portability and machine readability decide later migration and automation.
