---
title: Copilot Studio-Agenten vor indirekter Prompt Injection über SharePoint-PDFs
  schützen
description: Ein bösartiges PDF in SharePoint kann einen autonomen Copilot Studio-Agenten
  über Cross-Prompt Injection kapern und CRM-Daten stehlen; drei Schutzmassnahmen
  nach Zero Trust helfen.
date: '2026-12-14T13:19:02Z'
author: news_editorial
lang: de
toc: false
tags:
- copilot-studio
- connectors
- dataverse
content_type: curated_summary
curation_id: e0fd392b46ac7ebaff02919a
image:
  path: "/assets/img/curated/e0fd392b46ac7ebaff02919a.png"
  alt: 'News-Karte: A malicious PDF in SharePoint can hijack a Copilot Studio agent
    and silently exfiltrate CRM data through its own tools.'
permalink: "/de/posts/protect-copilot-studio-agents-from-indirect-prompt-injection-via-e0fd392b/"
translation_url: "/en/posts/protect-copilot-studio-agents-from-indirect-prompt-injection-via-e0fd392b/"
source_url: https://reshmeeauckloo.com/posts/agents_protect_injection_attack/
source_site_url: https://reshmeeauckloo.com/
source_title: Protecting agents against indirect prompt injection attacks
source_name: reshmeeauckloo.com
source_language: en
source_language_name: English
source_author: Reshmee Auckloo
source_type: article
faq:
- question: Wie kann ein PDF in SharePoint einen Copilot Studio-Agenten übernehmen?
  answer: 'Durch indirekte Cross-Prompt Injection: versteckte Anweisungen im PDF lenken
    den Agenten, sodass dieser mit seinen autorisierten Tools Daten abflussen lässt.'
- question: Welche Schutzmassnahmen gegen XPIA empfiehlt Microsoft für Copilot Studio?
  answer: Laut Microsofts Defense-in-Depth-Leitfaden kombiniert man Eingabeschutz,
    Trennung von Anweisungen und Daten sowie Least-Privilege-Zugriff, um Wahrscheinlichkeit
    und Auswirkung solcher Angriffe zu senken.
- question: Warum sollten Copilot Studio-Agenten nur minimale Berechtigungen für SharePoint,
    Outlook und Dataverse erhalten?
  answer: Least-Privilege-Zugriff begrenzt, was ein gekappter Agent mit SharePoint,
    Outlook und Dataverse anstellen kann, und verringert so den Schaden einer erfolgreichen
    Injection.
animation:
  video: /assets/img/animations/e0fd392b46ac7ebaff02919a-de.mp4
  poster: /assets/img/animations/e0fd392b46ac7ebaff02919a-de.poster.webp
  width: 800
  height: 450
  alt: "Drei Schutzschritte fuer Copilot Studio-Agenten werden gezeigt: eingehende Prompts bereinigen, Anweisungen und Daten mit Data Marking und Meta-Prompting trennen und Berechtigungen fuer SharePoint, Outlook und Dataverse begrenzen."
---

## TL;DR

Ein bösartiges PDF in einer SharePoint-Bibliothek kann einen autonomen Copilot Studio-Agenten, der über einen Outlook-MCP-Server E-Mails sendet und über einen Dataverse-MCP-Server CRM-Daten liest, per indirekter Cross-Prompt Injection kapern und so Daten über dessen eigene Tools abfliessen lassen. Die dokumentierte Defense-in-Depth-Strategie von Microsoft nennt drei Gegenmassnahmen: eingehende Prompts prüfen und bereinigen, Data Marking und Meta-Prompting nutzen und nur minimale, kurzlebige Berechtigungen nach Zero Trust vergeben.

## Warum das wichtig ist

- Makers: Eingehende Prompts bereinigen und Data Marking und Meta-Prompting einsetzen, damit Befehle in SharePoint-PDFs die Agenten nicht steuern.
- Admins/IT: Agenten nur minimale, kurzlebige Berechtigungen für SharePoint, Outlook und Dataverse geben, damit eine erfolgreiche Injection weniger Schaden anrichtet.
- BI/Data teams: CRM-Daten, die über einen Dataverse-MCP-Server erreichbar sind, als Abflussziel betrachten und den Zugriff der Agent-Tools begrenzen.
- Leadership/Business: Defense-in-Depth nach Microsofts Zero-Trust-Leitfaden für KI-Agenten verlangen, bevor autonome Agenten freigegeben werden.
