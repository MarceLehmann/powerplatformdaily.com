---
title: 'Power Pages: Datenaktualisierung nahezu in Echtzeit, Genehmigungen nach 15
  bis 20 Sekunden'
description: Laut Quelle vom 18.12.2026 löscht Power Pages das zwischengespeicherte
  Ergebnis nach einem Dataverse-Speichern meist innerhalb von 15 bis 20 Sekunden,
  wenn Change Tracking aktiviert ist.
date: '2026-12-19T07:31:09Z'
author: news_editorial
lang: de
toc: false
tags:
- power-apps
- dataverse
content_type: curated_summary
curation_id: b071d0b2c73d996557724a41
image:
  path: "/assets/img/curated/b071d0b2c73d996557724a41.png"
  alt: 'News-Karte: Power Pages now clears its cache within 15 to 20 seconds once
    Dataverse saves a change.'
permalink: "/de/posts/power-pages-near-real-time-data-refresh-approvals-visible-in-15-to-20-b071d0b2/"
translation_url: "/en/posts/power-pages-near-real-time-data-refresh-approvals-visible-in-15-to-20-b071d0b2/"
source_url: https://flowaltdelete.ca/2026/12/18/chatgpt-skydive-ai-weekly-december-18-2026/
source_site_url: https://flowaltdelete.ca/
source_title: 'AI Weekly: How quickly does a Power Pages approval show up?'
source_name: Flow Alt Delete
source_language: en
source_language_name: English
source_author: Josh Cook
source_published_at: '2026-12-18'
source_type: article
faq:
- question: Muss ich Change Tracking aktivieren, damit Power Pages aktuelle Daten
    schneller anzeigt?
  answer: Ja, die Dataverse-Tabelle, die die Website liest, muss Change Tracking aktiviert
    haben. Einmal eingeschaltet lässt sich die Einstellung nicht mehr ausschalten.
- question: Warum sieht ein Portalbesucher noch den alten Genehmigungsstatus?
  answer: Wer die Seite schon offen hat, muss sie neu laden oder eine neue Anfrage
    stellen. Ausgelastete Tabellen können ebenfalls länger als 20 Sekunden brauchen.
- question: Wie sende ich Power Pages Serverdaten an Application Insights?
  answer: In einer Preview lassen sich Serveranfragezeiten, Abhängigkeiten und Ausnahmen
    an die eigene Azure Application Insights Ressource senden, hilfreich bei langsamen
    Seiten mit aktuellen Daten.
---

## TL;DR

Laut Quelle vom 18.12.2026 kündigte Microsoft am 17. Dezember an, dass Power Pages das zwischengespeicherte Ergebnis nach dem Speichern in Dataverse typischerweise innerhalb von 15 bis 20 Sekunden löscht, statt bis zu 15 Minuten zu warten. Die Tabelle braucht Change Tracking, offene Seiten müssen neu geladen werden, und stark beanspruchte Tabellen können länger dauern.

## Warum das wichtig ist

- Makers: Change Tracking für die Dataverse-Tabelle der Website aktivieren und einen Testdatensatz prüfen, denn die Einstellung lässt sich später nicht mehr deaktivieren.
- Admins/IT: Bei langsamen Seiten das neue Preview-Feature nutzen, das Serveranfragezeiten, Abhängigkeiten und Ausnahmen an die eigene Azure Application Insights Ressource sendet.
