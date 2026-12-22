---
title: Agent 365 und Entra Agent ID erfassen jetzt Agents von 11 Drittanbieter-Plattformen
description: Laut Quelle vom 22.12.2026 erweitert Microsoft Entra Agent ID und Agent
  365 auf verbundene Agents von 11 Plattformen; Aktivitätsüberwachung und dynamisches
  Agentrisiko bleiben in der Vorschau.
date: '2026-12-22T07:30:41Z'
author: news_editorial
lang: de
toc: false
tags:
- copilot-studio
- dataverse
- roadmap
content_type: curated_summary
curation_id: 33534d1471b4fe8cf6d78868
image:
  path: "/assets/img/curated/33534d1471b4fe8cf6d78868.png"
  alt: 'News-Karte: Agent 365 and Entra Agent ID now reach agents from 11 platforms,
    including Salesforce, SAP and ServiceNow.'
permalink: "/de/posts/agent-365-and-entra-agent-id-extend-to-agents-on-11-third-party-33534d14/"
translation_url: "/en/posts/agent-365-and-entra-agent-id-extend-to-agents-on-11-third-party-33534d14/"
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
- question: Welche Plattformen unterstützt Entra Agent ID für verbundene Agents?
  answer: Laut der Ankündigung vom 16.12.2026 werden verbundene Agents aus 11 Plattformen
    unterstützt, darunter Salesforce Agentforce, Amazon AgentCore, Google Vertex AI,
    SAP und ServiceNow.
- question: Ist die Aktivitätsüberwachung in Agent 365 schon allgemein verfügbar?
  answer: Nein. Laut Quelle befindet sie sich in der Vorschau, und die Abdeckung variiert
    je nach Plattform, weshalb die nativen Audit-Protokolle der Plattformen weiterhin
    nötig bleiben.
- question: Was steht im Microsoft 365 Roadmap-Element 581894 zu Dataverse-Agent-Identitäten?
  answer: Es sieht vor, Entra-Agentanwendungen als Dataverse-Agentbenutzer mit least-privileged
    Sicherheitsrollen bereitzustellen und deren Aktionen zu auditieren; gelistet ist
    es für GCC, GCC High und DoD.
---

## TL;DR

Laut Quelle vom 22.12.2026 unterstützt Microsoft Entra Agent ID verbundene Agents aus 11 Plattformen, darunter Salesforce Agentforce, Amazon AgentCore, Google Vertex AI, SAP, ServiceNow und UiPath. Der Rollout soll bis Dezember 2026 abgeschlossen sein. Aktivitätsüberwachung und dynamisches Agentrisiko bleiben in der Vorschau, und die Durchsetzung bleibt bei der Laufzeitumgebung des jeweiligen Anbieters.

## Warum das wichtig ist

- Admins/IT: Laut Quelle vom 22.12.2026 wird die Unterstützung für 11 Plattformen gerade ausgerollt; das Agentregister jetzt aufbauen, die Überwachungstiefe je Plattform dokumentieren und Vorschau-Abdeckung nicht als vollständige Überwachung berichten.
- Leadership/Business: Für jeden Agenten einen Verantwortlichen und einen getrennten Sponsor benennen und eine Abschaltregel beim Go-live festlegen, weil verwaiste Agents mit gültigen Berechtigungen der häufigste Fehler sind.
- Makers: Roadmap-Element 581894 beobachten, das Dataverse-Agentbenutzer mit least-privileged Sicherheitsrollen und auditierten Aktionen vorsieht; gelistet für GCC, GCC High und DoD, Verfügbarkeit in der kommerziellen Cloud prüfen.
