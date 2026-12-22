---
title: Power Automate for desktop June 2026 update adds Invoke Local LLM action
description: According to the source of 2026-12-22, build 2606 added the Invoke Local
  LLM action for desktop flows, Get UI and Get web control actions, variable defaults
  and version management enhancements.
date: '2026-12-22T13:30:54Z'
author: news_editorial
lang: en
toc: false
tags:
- power-automate
content_type: curated_summary
curation_id: f45d17d881e7f742953d3289
image:
  path: "/assets/img/curated/f45d17d881e7f742953d3289.png"
  alt: 'News card: Desktop flows can now call local LLM servers with a new Invoke
    Local LLM action.'
permalink: "/en/posts/power-automate-for-desktop-june-2026-update-adds-invoke-local-llm-f45d17d8/"
translation_url: "/de/posts/power-automate-for-desktop-june-2026-update-adds-invoke-local-llm-f45d17d8/"
source_url: https://note.com/kinuasa/n/n620cd0ab901c
source_site_url: https://note.com/
source_title: 'Power Automate for desktop 2026年のアップデート振り返り: 2026年6月のアップデート（Build 2606）'
source_name: note.com
source_language: ja
source_language_name: ja
source_author: kinuasa
source_published_at: '2026-12-22'
source_type: article
faq:
- question: How do I run a local LLM from a Power Automate desktop flow?
  answer: The Invoke Local LLM action in the Local LLM module sends prompts to any
    OpenAI chat completions compatible server, including locally hosted models such
    as Ollama.
- question: Which settings can I configure for the Invoke Local LLM action?
  answer: Basic inputs cover endpoint URL, model settings, user prompt and optional
    attachments; advanced options add system prompt, temperature, max tokens, response
    format, timeout and API key.
- question: Can I give a variable a fallback value in Power Automate for desktop?
  answer: Yes, the flow designer now supports assigning a default value that applies
    whenever no other value has been set for the variable.
---

## TL;DR

The June 2026 Power Automate for desktop update, build 2606, introduced an Invoke Local LLM action in a new Local LLM module, letting desktop flows send prompts to OpenAI-compatible servers including local hosts such as Ollama. It also added Get UI control and Get web control actions for parameterized selectors, variable default values, and version comparison and troubleshooting improvements.

## Why it matters

- Makers: Add AI steps to desktop flows with the new Invoke Local LLM action, pointing it at an OpenAI-compatible endpoint such as a local Ollama server, and use Get UI control or Get web control with parameterized selectors for dynamic elements; variable defaults give fallbacks.
- Admins/IT: Update machines to build 2606 so proxy-based environments get better diagnostics, verify premium features and permissions before running the flow checker in pay-as-you-go environments, and note the theme default now follows the system.
