---
title: Parallele Copilot Studio Agent-Tests durch einen umgekehrten Trichter aus Browser-Tabs
description: Copilot Studio Testfenster-Gespr├ñche laufen nebeneinander in bis zu
  drei Edge-Tabs, gesteuert von Claude Code und Playwright ├╝ber CDP durch einen reverse
  SSH-Tunnel.
date: '2026-12-28T07:31:12Z'
author: news_editorial
lang: de
toc: false
tags:
- copilot-studio
- power-automate
- dataverse
content_type: curated_summary
curation_id: 1e561bafc11cb8cdbdb422fa
image:
  path: "/assets/img/curated/1e561bafc11cb8cdbdb422fa.png"
  alt: 'News-Karte: Three agent tests run side by side: an AI agent drives the Copilot
    Studio test pane through a reverse tunnel.'
permalink: "/de/posts/parallel-copilot-studio-agent-tests-through-a-reverse-funnel-of-1e561baf/"
translation_url: "/en/posts/parallel-copilot-studio-agent-tests-through-a-reverse-funnel-of-1e561baf/"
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
- question: Verbrauchen Flows, die aus dem Copilot Studio Testfenster gestartet werden,
    Copilot Credits?
  answer: Nein, laut Quelle verbrauchen diese Flow-Runs und Prompts in Themen keine
    Credits; nur Prompts innerhalb eines Agent Flows werden auch dort abgerechnet.
- question: Warum zeigte der Agent FlowActionTimedOut, obwohl der Flow die Zeile anlegte?
  answer: Der Flow ├╝berschritt die 100 Sekunden, die Copilot Studio f├╝r eine Antwort
    erlaubt, darum zeigte der Chat einen Fehler, w├ñhrend der Flow weiterlief und
    die Zeile trotzdem erstellte.
- question: Warum scheitert das Anh├ñngen einer Testdatei per Pfad bei der Automatisierung
    des Testfensters?
  answer: Der Browser l├ñuft auf dem Laptop, die Datei liegt auf dem Server, darum
    muss die Automatisierung die Datei als Bytes senden statt als Pfad.
animation:
  video: /assets/img/animations/1e561bafc11cb8cdbdb422fa-de.mp4
  poster: /assets/img/animations/1e561bafc11cb8cdbdb422fa-de.poster.webp
  width: 800
  height: 450
  alt: "Das Diagramm zeigt einen Copilot Studio Testfall, bei dem der Agent einen Vertrag liest, einen Flow startet, eine Dataverse-Zeile schreibt und das Ergebnis ueber die Power Automate API geprueft wird."
---

## TL;DR

Jeder Testfall f├╝r den Copilot Studio Agenten dauert in diesem Kundenprojekt ein bis drei Minuten, weil der Agent einen Vertrag liest, einen Flow startet und eine Dataverse-Zeile schreibt. Ein KI-Agent steuert nun das Testfenster in bis zu drei Edge-Tabs gleichzeitig ├╝ber das Chrome DevTools Protocol durch einen umgekehrten SSH-Tunnel und pr├╝ft jeden Flow-Run zus├ñtzlich ├╝ber die Power Automate API.

## Warum das wichtig ist

- Makers: Bei langsamen Agent-Tests das Copilot Studio Testfenster in bis zu drei parallelen Edge-Tabs ├╝ber das Chrome DevTools Protocol steuern und nur unabh├ñngige F├ñlle parallel laufen lassen.
- Makers: Jeden Test ├╝ber die Power Automate API pr├╝fen statt ├╝ber den Chat, denn nach 100 Sekunden zeigt der Chat einen Fehler, w├ñhrend der Flow die Dataverse-Zeile trotzdem anlegt.
- Admins/IT: Diese L├Âsung h├ñlt die Anmeldung auf dem Laptop, beide Tunnelenden lauschen nur lokal und ein separates Edge-Profil begrenzt den Zugriff auf das Testfenster.
