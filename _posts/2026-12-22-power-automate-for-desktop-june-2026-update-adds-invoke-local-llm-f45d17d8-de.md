---
title: 'Power Automate for Desktop: Build 2606 bringt lokale LLM-Aufrufe in Desktop-Flows'
description: Laut Quelle vom 22.12.2026 brachte Build 2606 die Aktion Invoke Local
  LLM für Desktop-Flows, Get UI Control und Get Web Control, Variablen-Standardwerte
  und erweiterte Versionsverwaltung.
date: '2026-12-22T13:30:54Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
content_type: curated_summary
curation_id: f45d17d881e7f742953d3289
image:
  path: "/assets/img/curated/f45d17d881e7f742953d3289.png"
  alt: 'News-Karte: Desktop flows can now call local LLM servers with a new Invoke
    Local LLM action.'
permalink: "/de/posts/power-automate-for-desktop-june-2026-update-adds-invoke-local-llm-f45d17d8/"
translation_url: "/en/posts/power-automate-for-desktop-june-2026-update-adds-invoke-local-llm-f45d17d8/"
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
- question: Wie rufe ich ein lokales LLM aus einem Power Automate Desktop-Flow auf?
  answer: Die Aktion Invoke Local LLM im Modul Local LLM sendet Prompts an jeden mit
    der OpenAI Chat Completions API kompatiblen Server, auch an lokal gehostete Modelle
    wie Ollama.
- question: Welche Einstellungen bietet die Aktion Invoke Local LLM in Power Automate
    for desktop?
  answer: Zu den Grundeingaben gehören Endpunkt-URL, Modelleinstellungen, User-Prompt
    und optionale Anhänge; in den erweiterten Optionen lassen sich System-Prompt,
    Temperature, maximale Tokenzahl, Antwortformat, Timeout und API-Schlüssel festlegen.
- question: Kann ich einer Variablen in Power Automate for desktop einen Standardwert
    zuweisen?
  answer: Ja, der Flow-Designer unterstützt jetzt Fallback-Standardwerte, die verwendet
    werden, wenn der Variablen kein anderer Wert zugewiesen wurde.
---

## TL;DR

Das Juni-2026-Update von Power Automate for desktop, Build 2606, brachte die neue Aktion Invoke Local LLM im Modul Local LLM: Desktop-Flows können Prompts an OpenAI-kompatible Server senden, auch an lokale Modelle wie Ollama. Hinzu kamen Get UI Control und Get Web Control, Standardwerte für Variablen sowie Verbesserungen bei Versionsvergleich und Fehlerdiagnose.

## Warum das wichtig ist

- Maker: Binden Sie mit der neuen Aktion Invoke Local LLM KI-Schritte in Desktop-Flows ein, indem Sie einen OpenAI-kompatiblen Endpunkt wie einen lokalen Ollama-Server angeben, und nutzen Sie Get UI Control oder Get Web Control mit parametrisierbaren Selektoren; Standardwerte für Variablen bieten Rückfallebenen.
- Admins/IT: Aktualisieren Sie auf Build 2606, damit Proxy-Umgebungen von besseren Diagnosen profitieren, und prüfen Sie Premium-Funktionen und Berechtigungen, bevor Sie den Flow Checker in Pay-As-You-Go-Umgebungen nutzen.
