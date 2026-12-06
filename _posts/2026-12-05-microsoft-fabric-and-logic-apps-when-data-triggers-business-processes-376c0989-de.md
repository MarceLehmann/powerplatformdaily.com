---
title: 'Microsoft Fabric und Logic Apps: Wenn Daten Geschäftsprozesse auslösen'
description: 'Laut Quelle vom 05.12.2026: Fabric Real-Time Intelligence erkennt kritischen
  Lagerbestand per Activator, eine Pipeline ruft per HTTP die Logic App zur Nachbestellung
  auf.'
date: '2026-12-05T19:42:37Z'
author: news_editorial
lang: de
toc: false
tags:
- fabric
- connectors
content_type: curated_summary
curation_id: 376c0989bda9c8b7e62c3846
image:
  path: "/assets/img/curated/376c0989bda9c8b7e62c3846.png"
  alt: 'News-Karte: Fabric Real-Time Intelligence spots the event, Logic Apps turns
    it into a business process.'
permalink: "/de/posts/microsoft-fabric-and-logic-apps-when-data-triggers-business-processes-376c0989/"
translation_url: "/en/posts/microsoft-fabric-and-logic-apps-when-data-triggers-business-processes-376c0989/"
source_url: https://www.mvptreff.de/2026/12/05/microsoft-fabric-und-logic-apps-hand-in-hand-wenn-daten-geschaeftsprozesse-ausloesen/
source_site_url: https://www.mvptreff.de/
source_title: 'Microsoft Fabric und Logic Apps Hand in Hand: Wenn Daten Geschäftsprozesse
  auslösen'
source_name: MVPTreff
source_language: de
source_language_name: Deutsch
source_author: Sebastian Meyer
source_published_at: '2026-12-05'
source_type: article
faq:
- question: Wie startet der Fabric Activator eine Logic App?
  answer: Eine Regel auf dem Objekt Stock Item startet bei Unterschreiten des Bestandswerts
    eine Fabric-Pipeline, und diese ruft die Logic App per HTTP auf.
- question: Wo werden gefilterte Events aus einem Fabric-Eventstream gespeichert?
  answer: Jeder Ereignistyp landet in einem eigenen Event Store, dahinter steckt ein
    Eventhouse mit KQL-Datenbank für Streamingdaten und KQL-Abfragen.
- question: Was tun, wenn ein Fabric-Pipeline-Aufruf der Logic App fehlschlägt?
  answer: Die Run History zeigt, ob Trigger oder HTTP-Aufruf scheiterte; nach der
    Korrektur startet die Rerun-Funktion den Lauf erneut.
animation:
  video: /assets/img/animations/376c0989bda9c8b7e62c3846-de.mp4
  poster: /assets/img/animations/376c0989bda9c8b7e62c3846-de.poster.webp
  width: 800
  height: 450
  alt: "Inventarereignisse gehen in einen Fabric-Eventstream, eine Activator-Regel auf Stock Item erkennt Bestand unter 20, eine Fabric-Pipeline startet, und ein HTTP-Aufruf startet die Logic App zur Nachbestellung."
---

## TL;DR

In einer Demo vom 05.12.2026 sendet ein Python-Skript Bestellungen, Telemetrie und Lagerbestände von zwölf Filialen an einen Fabric-Eventstream; gefilterte Event Stores halten die Typen in KQL-Datenbanken. Eine Activator-Regel auf Stock Item startet bei Bestand unter 20 eine Pipeline, die per HTTP eine Logic App aufruft und die Nachbestellung im Warenwirtschaftssystem auslöst.

## Warum das wichtig ist

- BI/Data-Teams: Activator-Regel auf dem Inventar-Stream einrichten, damit eine Grenzwertüberschreitung eine Pipeline startet, statt auf einen Reportleser zu warten.
- Makers: Pipeline per HTTP an die Logic App anbinden und Store-ID, Artikel und einen statischen Requested-by-Wert übergeben, damit der Nachbestellprozess automatisch läuft.
- Admins/IT: Run History in Logic Apps und Fabric nutzen, um fehlgeschlagene Läufe zu erkennen, zu korrigieren und per Rerun erneut zu starten.
