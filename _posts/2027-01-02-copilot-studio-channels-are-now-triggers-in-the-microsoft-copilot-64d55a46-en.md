---
title: 'Copilot Studio: channels are now triggers in the Microsoft Copilot harness'
description: 'Per the 2027-01-02 source, Copilot Studio''s Microsoft Copilot harness
  manages channels as triggers: chat triggers for Copilot and Teams, event triggers
  for autonomous runs, MCP and A2A in preview.'
date: '2027-01-02T13:31:00Z'
author: news_editorial
lang: en
toc: false
tags:
- copilot-studio
- connectors
content_type: curated_summary
curation_id: 64d55a46dd884f1ced6921aa
image:
  path: "/assets/img/curated/64d55a46dd884f1ced6921aa.png"
  alt: 'News card: In Copilot Studio, channels are now triggers: chat and event triggers
    both start agents in the Microsoft Copilot harness.'
permalink: "/en/posts/copilot-studio-channels-are-now-triggers-in-the-microsoft-copilot-64d55a46/"
translation_url: "/de/posts/copilot-studio-channels-are-now-triggers-in-the-microsoft-copilot-64d55a46/"
source_url: https://flali.hatenablog.com/entry/CopilotStudioTrigger
source_site_url: https://flali.hatenablog.com/
source_title: "【Copilot Studio】チャネルからトリガーへ"
source_name: ふらりのメモ書き
source_language: ja
source_language_name: ja
source_author: flali
source_published_at: '2027-01-02'
source_type: article
faq:
- question: Are existing Copilot Studio Teams channels migrated to triggers?
  answer: Yes. The source of 2027-01-02 says existing Microsoft Copilot and Teams
    channels move to conversational triggers automatically, so re-adding them is unnecessary.
- question: Which Copilot Studio triggers are still in preview?
  answer: MCP protocol and A2A protocol triggers. When the post was written they did
    not show even in an early environment, and preview features may not be available
    in every environment.
- question: Do Copilot Studio event triggers run before the agent is published?
  answer: No. Event triggers only run automatically after the agent is published;
    makers can test beforehand with the flask icon, including replays of past trigger
    events.
---

## TL;DR

According to the post of 2027-01-02, Copilot Studio&\#39;s Microsoft Copilot harness manages former channel settings as triggers. Conversational triggers such as Chat with the agent cover Microsoft Copilot and Teams, while event triggers start agents autonomously on SharePoint, Outlook, OneDrive or schedule events. MCP and A2A protocol triggers are in preview, the standard harness keeps channels, and existing Copilot and Teams channels migrate automatically.

## Why it matters

- Makers: Rebuild your mental model so Copilot and Teams entry points are triggers, add event triggers with extra instructions for SharePoint, Outlook or schedules, and republish whenever triggers, instructions or tools change.
- Admins/IT: The harness bills by usage, so agent use, building, testing and evaluation can consume Copilot credits, and preview triggers such as MCP and A2A may not show in every environment.
