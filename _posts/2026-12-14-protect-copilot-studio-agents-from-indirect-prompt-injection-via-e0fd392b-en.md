---
title: Protect Copilot Studio agents from indirect prompt injection via SharePoint
  PDFs
description: A SharePoint PDF can hijack an autonomous Copilot Studio agent through
  cross-prompt injection and exfiltrate CRM data; Microsoft's defense-in-depth guidance
  offers three mitigations.
date: '2026-12-14T13:19:02Z'
author: news_editorial
lang: en
toc: false
tags:
- copilot-studio
- connectors
- dataverse
content_type: curated_summary
curation_id: e0fd392b46ac7ebaff02919a
image:
  path: "/assets/img/curated/e0fd392b46ac7ebaff02919a.png"
  alt: 'News card: A malicious PDF in SharePoint can hijack a Copilot Studio agent
    and silently exfiltrate CRM data through its own tools.'
permalink: "/en/posts/protect-copilot-studio-agents-from-indirect-prompt-injection-via-e0fd392b/"
translation_url: "/de/posts/protect-copilot-studio-agents-from-indirect-prompt-injection-via-e0fd392b/"
source_url: https://reshmeeauckloo.com/posts/agents_protect_injection_attack/
source_site_url: https://reshmeeauckloo.com/
source_title: Protecting agents against indirect prompt injection attacks
source_name: reshmeeauckloo.com
source_language: en
source_language_name: English
source_author: Reshmee Auckloo
source_type: article
faq:
- question: How can a PDF in SharePoint hijack a Copilot Studio agent?
  answer: 'Through indirect cross-prompt injection: hidden instructions in the PDF
    manipulate the agent''s behaviour, so it uses its own authorized tools to leak
    data.'
- question: Which defenses does Microsoft describe against XPIA attacks on agents?
  answer: Microsoft's defense-in-depth guidance combines input protection, instruction
    and data separation, and least-privilege access to reduce the likelihood and impact
    of such attacks.
- question: Why should Copilot Studio agent permissions be minimal and short-lived?
  answer: Least-privilege, short-lived access to SharePoint, Outlook and Dataverse
    limits what a hijacked agent can do, shrinking the impact of a successful injection.
animation:
  video: /assets/img/animations/e0fd392b46ac7ebaff02919a-en.mp4
  poster: /assets/img/animations/e0fd392b46ac7ebaff02919a-en.poster.webp
  width: 800
  height: 450
  alt: "Three mitigation steps are shown for Copilot Studio agents: sanitize incoming prompts, separate instructions and data with data marking and meta-prompting, and limit SharePoint, Outlook and Dataverse permissions."
---

## TL;DR

A malicious PDF in a SharePoint library can hijack an autonomous Copilot Studio agent that emails via an Outlook MCP server and reads CRM records via a Dataverse MCP server, causing silent data exfiltration through the agent&\#39;s own authorized tools. Microsoft&\#39;s documented defense-in-depth guidance lists three mitigations: sanitize incoming prompts, use data marking and meta-prompting, and grant only minimal, short-lived permissions per Zero Trust.

## Why it matters

- Makers: Sanitize incoming prompts and use data marking and meta-prompting so commands hidden in SharePoint PDFs cannot steer your Copilot Studio agents.
- Admins/IT: Grant agents only minimal, short-lived permissions to SharePoint, Outlook and Dataverse so a successful injection cannot exfiltrate CRM data.
- BI/Data teams: Assume CRM records surfaced through a Dataverse MCP server are an exfiltration target and limit what agent tools can reach.
- Leadership/Business: Require a defense-in-depth posture aligned with Microsoft&\#39;s Zero Trust guidance for AI agents before approving autonomous agents.
