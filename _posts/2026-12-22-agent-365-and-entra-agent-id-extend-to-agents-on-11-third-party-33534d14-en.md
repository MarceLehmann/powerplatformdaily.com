---
title: Agent 365 and Entra Agent ID extend to agents on 11 third-party platforms
description: According to the source of 2026-12-22, Microsoft expanded Entra Agent
  ID and Agent 365 to connected agents on 11 platforms, with activity monitoring and
  dynamic agent risk still in preview.
date: '2026-12-22T07:30:41Z'
author: news_editorial
lang: en
toc: false
tags:
- copilot-studio
- dataverse
- roadmap
content_type: curated_summary
curation_id: 33534d1471b4fe8cf6d78868
image:
  path: "/assets/img/curated/33534d1471b4fe8cf6d78868.png"
  alt: 'News card: Agent 365 and Entra Agent ID now reach agents from 11 platforms,
    including Salesforce, SAP and ServiceNow.'
permalink: "/en/posts/agent-365-and-entra-agent-id-extend-to-agents-on-11-third-party-33534d14/"
translation_url: "/de/posts/agent-365-and-entra-agent-id-extend-to-agents-on-11-third-party-33534d14/"
source_url: https://holgerimbery.blog/agent-365-third-party-agents-entra-agent-id
source_site_url: https://holgerimbery.blog/
source_title: Agent 365 Now Sees Agents from Salesforce, Google and AWS. What That
  Changes for Governance
source_name: Holger Imbery fieldnotes and insights
source_language: en
source_language_name: English
source_author: Holger Imbery
source_published_at: '2026-12-22'
source_type: article
faq:
- question: Does Microsoft Entra Agent ID support Salesforce Agentforce and ServiceNow
    agents?
  answer: Yes. According to the December 16, 2026 announcement, Entra Agent ID covers
    connected agents from 11 platforms, including Salesforce Agentforce, Amazon AgentCore,
    Google Vertex AI, SAP and ServiceNow.
- question: Is Agent 365 activity monitoring already generally available?
  answer: No. The source of 2026-12-22 describes it as preview with coverage that
    varies by platform, so each platform's native audit logs remain necessary.
- question: What does Microsoft 365 roadmap item 581894 say about Dataverse agent
    identities?
  answer: It plans provisioning Entra agent applications as Dataverse agent users
    with least-privileged security roles and audited actions, listed for GCC, GCC
    High and DoD clouds.
---

## TL;DR

According to the source of 2026-12-22, Microsoft expanded Entra Agent ID support so Agent 365 can register connected agents from 11 platforms, including Salesforce Agentforce, Amazon AgentCore, Google Vertex AI, SAP, ServiceNow and UiPath. Rollout is expected to complete in December 2026. Activity monitoring and dynamic agent risk remain in preview, and enforcement stays with each vendor&\#39;s runtime.

## Why it matters

- Admins/IT: Per the source of 2026-12-22, Agent 365 support for 11 platforms is rolling out; start the agent register now, record monitoring depth per platform, and do not report preview coverage as complete monitoring.
- Leadership/Business: Assign an owner and a separate sponsor for every agent and set a retirement rule at go-live, because orphaned agents with valid access are the common failure the author describes.
- Makers: Watch roadmap item 581894, which plans Dataverse agent users with least-privileged security roles and audited actions; it is listed for GCC, GCC High and DoD, so check commercial cloud availability.
