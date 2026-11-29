---
title: 'Power Automate: Doppelgenehmigungen bei hohem Transaktionsaufkommen verhindern'
description: Laut Quelle vom 28.11.2026 entstehen doppelte Genehmigungen in Power
  Automate durch mehrfache Trigger, schwache Triggerbedingungen und Parallelitätseinstellungen,
  die nicht zum Prozess passen.
date: '2026-11-29T01:30:49Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
content_type: curated_summary
curation_id: bb5e528844a96b8b0c28824d
image:
  path: "/assets/img/curated/bb5e528844a96b8b0c28824d.png"
  alt: 'News-Karte: Duplicate approvals in Power Automate are not bad luck. They are
    missing trigger conditions, concurrency control and idempotent design.'
permalink: "/de/posts/power-automate-how-to-stop-duplicate-approvals-under-high-transaction-bb5e5288/"
translation_url: "/en/posts/power-automate-how-to-stop-duplicate-approvals-under-high-transaction-bb5e5288/"
source_url: https://softchief.com/microsoft-project-problems-solutions/
source_site_url: https://softchief.com/
source_title: 'Power Automate: Why are approvals running multiple times?'
source_name: Softchief Learn
source_language: en
source_language_name: English
source_author: Sanjaya Prakash Pradhan
source_published_at: '2026-11-28'
source_type: article
faq:
- question: Warum läuft mein Power Automate Genehmigungsflow bei derselben Anfrage
    doppelt?
  answer: Die Quelle nennt mehrere Flow-Trigger für dasselbe Ereignis, schwache Triggerbedingungen
    und Parallelitätseinstellungen, die nicht zum Prozess passen. Eine eindeutige
    Anfrage-ID hilft dagegen.
- question: Wie mache ich einen Power Automate Flow idempotent?
  answer: Verarbeiten Sie jedes Geschäftsereignis nur einmal, gestützt auf eine eindeutige
    Transaktionskennung. Die Quelle empfiehlt zudem, Parallelitätssteuerung und Retry-Richtlinien
    zu prüfen.
- question: Warum sendet Power Automate bei Genehmigungen mehrfach Benachrichtigungen?
  answer: Wiederholte Benachrichtigungen deuten auf unzureichende Fehlerbehandlung
    und Retry-Planung hin. Klare Ausführungsprotokolle und definierte Fehlermechanismen
    helfen, Fehlläufe kontrolliert zu verarbeiten.
---

## TL;DR

Laut Quelle vom 28.11.2026 lieferte ein Power-Automate-Genehmigungsworkflow für Einkaufsanfragen bei hohem Aufkommen doppelte Genehmigungen, wiederholte Benachrichtigungen und inkonsistente Statusmeldungen. Als Ursachen nennt der Text mehrfache Flow-Trigger für dasselbe Ereignis, schwache Triggerbedingungen und falsche Parallelitätseinstellungen. Als Lösung empfiehlt er präzise Triggerbedingungen, eine eindeutige Anfrage-ID, idempotente Verarbeitung und geprüfte Retry-Richtlinien.

## Warum das wichtig ist

- Makers: Präzise Triggerbedingungen, eine eindeutige Anfrage-ID und idempotente Verarbeitung einbauen, damit Genehmigungsflows bei gleichzeitigen Anfragen korrekt bleiben.
- Admins/IT: Ausführungsprotokolle überwachen und Parallelitäts- sowie Retry-Richtlinien abstimmen, um doppelte Läufe früh zu erkennen.
