---
title: 'Geschäftsprozessflüsse oder Power Automate: geführte Stufen oder Hintergrundautomatisierung'
description: 'Praxisleitfaden für Power Platform-Architekten: wann Geschäftsprozessflüsse
  für geführte Stufen sinnvoll sind, wann Power Automate automatisiert und wie sich
  beides in Dataverse kombinieren lässt.'
date: '2026-12-09T07:28:42Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
- dataverse
- power-apps
- connectors
content_type: curated_summary
curation_id: 10feaa380f61f693b7e65ac8
image:
  path: "/assets/img/curated/10feaa380f61f693b7e65ac8.png"
  alt: 'News-Karte: Business Process Flows guide people through stages, while Power
    Automate runs the background work.'
permalink: "/de/posts/business-process-flows-vs-power-automate-choosing-guided-stages-or-10feaa38/"
translation_url: "/en/posts/business-process-flows-vs-power-automate-choosing-guided-stages-or-10feaa38/"
source_url: https://softchief.com/business-process-flows-vs-power-automate/
source_site_url: https://softchief.com/
source_title: 'Business Process Flows vs Power Automate: How to Choose Between Guided
  Business Stages and Background Automation'
source_name: Softchief Technologies
source_language: en
source_language_name: English
source_author: Softchief
source_published_at: '2026-12-09'
source_type: article
faq:
- question: Wann setze ich in Dynamics 365 einen Geschäftsprozessfluss ein statt Power
    Automate?
  answer: Ein BPF passt, wenn Mitarbeiter geführte Stufen mit Pflichtschritten und
    Prozesssichtbarkeit brauchen; Power Automate, wenn Aktionen wie Genehmigungen
    oder Integrationen automatisch ausgeführt werden sollen.
- question: Wie verhindere ich, dass ein Cloud-Flow beim Aktualisieren desselben Dataverse-Datensatzes
    sich selbst erneut auslöst?
  answer: Mit Triggerbedingungen oder Filterattributen läuft der Flow nur bei relevanten
    Geschäftsänderungen, sonst kann die eigene Aktualisierung denselben Flow erneut
    starten.
- question: Wo speichere ich den Genehmigungsverlauf, in der Flow-Historie oder in
    einer Dataverse-Tabelle?
  answer: In einer eigenen Dataverse-Tabelle, denn Audits benötigen abfragbaren Verlauf,
    auf den Ansichten, Dashboards und Berichte mit Sicherheitskontrolle zugreifen
    können.
---

## TL;DR

Geschäftsprozessflüsse führen Nutzer durch Geschäftsstufen in modellgesteuerten Apps, während Power Automate ereignisgesteuerte Aktionen wie Genehmigungen, Benachrichtigungen und ERP-Integrationen ausführt. Anforderungen mit menschlicher Bearbeitung gehören in einen BPF, automatische Aktionen in Cloud-Flows. Genehmigungsverlauf in Dataverse-Tabellen speichern, Triggerbedingungen gegen zirkuläre Ausführungen nutzen und kritische Regeln serverseitig erzwingen.

## Warum das wichtig ist

- Makers: Jede Anforderung zuerst als geführte Nutzerführung oder automatische Ausführung einordnen, dann BPF, Power Automate oder beides wählen, und den Genehmigungsverlauf in Dataverse-Tabellen statt in der Flow-Historie ablegen.
- Admins/IT: Sicherheitsrollen für Prozessflüsse, Run-only-Berechtigungen und Verbindungsidentitäten bewusst konfigurieren und mit Triggerbedingungen zirkuläre Updates in hochfrequenten Umgebungen vermeiden.
