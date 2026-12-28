---
title: Parallel Copilot Studio agent tests through a reverse funnel of browser tabs
description: Copilot Studio test-pane conversations run side by side in up to three
  Edge tabs, driven by Claude Code and Playwright over CDP through a reverse SSH tunnel.
date: '2026-12-28T07:31:12Z'
author: news_editorial
lang: en
toc: false
tags:
- copilot-studio
- power-automate
- dataverse
content_type: curated_summary
curation_id: 1e561bafc11cb8cdbdb422fa
image:
  path: "/assets/img/curated/1e561bafc11cb8cdbdb422fa.png"
  alt: 'News card: Three agent tests run side by side: an AI agent drives the Copilot
    Studio test pane through a reverse tunnel.'
permalink: "/en/posts/parallel-copilot-studio-agent-tests-through-a-reverse-funnel-of-1e561baf/"
translation_url: "/de/posts/parallel-copilot-studio-agent-tests-through-a-reverse-funnel-of-1e561baf/"
source_url: https://www.karlex.fi/parallel-agent-testing-with-reverse-funnel/
source_site_url: https://www.karlex.fi/
source_title: Parallel Agent Testing with reverse funnel
source_name: Karlex
source_language: en
source_language_name: English
source_author: Karl-Johan Spiik
source_published_at: '2026-12-28'
source_type: article
faq:
- question: Do flow runs started from the Copilot Studio test pane consume Copilot
    Credits?
  answer: No, the source states those flow runs and prompts in topics are unbilled
    in the test pane; only prompts inside an agent flow are billed even there.
- question: Why did the agent show FlowActionTimedOut while the flow still created
    its row?
  answer: The flow exceeded the 100 seconds Copilot Studio allows for a response,
    so the chat showed an error while the flow kept running and created the row anyway.
- question: Why does attaching a test file by path fail when automating the test pane?
  answer: The browser runs on the laptop while the file sits on the server, so the
    automation has to send the file as bytes instead.
animation:
  video: /assets/img/animations/1e561bafc11cb8cdbdb422fa-en.mp4
  poster: /assets/img/animations/1e561bafc11cb8cdbdb422fa-en.poster.webp
  width: 800
  height: 450
  alt: "The diagram shows a Copilot Studio test case where the agent reads a contract, starts a flow, writes a Dataverse row, and the result is verified through the Power Automate API."
---

## TL;DR

Each Copilot Studio agent test case takes one to three minutes because the agent reads a contract, starts a flow and writes a Dataverse row. The author&\#39;s AI agent now runs test conversations side by side in up to three Edge tabs, driving the test pane over Chrome DevTools Protocol through a reverse SSH tunnel, and checks each flow run in the Power Automate API.

## Why it matters

- Makers: with slow agent cases, drive the Copilot Studio test pane in up to three parallel Edge tabs over CDP, and run only cases that share nothing.
- Makers: verify each test through the Power Automate API instead of the chat, because a 100-second limit can show FlowActionTimedOut while the flow still creates its Dataverse row.
- Admins/IT: this setup keeps the sign-in on the laptop, with local-only tunnel ends, a dedicated Edge profile and a rule to touch only the test pane.
