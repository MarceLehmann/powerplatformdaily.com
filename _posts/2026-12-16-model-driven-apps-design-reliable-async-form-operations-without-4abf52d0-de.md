---
title: 'Modellgesteuerte Apps: zuverlässige asynchrone Formularoperationen ohne Blockieren
  von Abläufen'
description: Modellgesteuerte Apps warten im OnSave auf JavaScript-Promises. Async-OnSave-Handler
  aktivieren, das 10-Sekunden-Timeout beachten und unabhängige Arbeit in den Hintergrund
  verlagern.
date: '2026-12-16T13:30:29Z'
author: news_editorial
lang: de
toc: false
tags:
- power-apps
- dataverse
- power-automate
content_type: curated_summary
curation_id: 4abf52d06bfbc5dcb082eca3
image:
  path: "/assets/img/curated/4abf52d06bfbc5dcb082eca3.png"
  alt: 'News-Karte: Async OnSave lets model-driven app forms wait for validation promises
    without blocking the user.'
permalink: "/de/posts/model-driven-apps-design-reliable-async-form-operations-without-4abf52d0/"
translation_url: "/en/posts/model-driven-apps-design-reliable-async-form-operations-without-4abf52d0/"
source_url: https://softchief.com/model-driven-apps-async-form-operations/
source_site_url: https://softchief.com/
source_title: 'Model-Driven Apps: How to Design Reliable Asynchronous Form Operations
  Without Blocking User Workflows'
source_name: Softchief Technologies
source_language: en
source_language_name: English
source_published_at: '2026-12-16'
source_type: article
faq:
- question: Wo aktiviere ich den Async-OnSave-Handler für eine modellgesteuerte App?
  answer: Bearbeiten Sie die App im Maker-Portal, öffnen Sie die Einstellungen, wählen
    Sie Features und schalten Sie dort den Async-OnSave-Handler ein.
- question: Wie lange wartet eine modellgesteuerte App im Async-OnSave auf ein Promise?
  answer: Standardmässig bis zu 10 Sekunden pro zurückgegebenem Promise. Mit disableAsyncTimeout
    auf den Ereignisargumenten heben Sie dieses Limit für einen Handler auf.
- question: Wartet OnChange in einer modellgesteuerten App genauso auf Promises wie
    OnSave?
  answer: Nein, OnChange wartet nicht auf zurückgegebene Promises. Starten Sie die
    Operation, behandeln Sie Fehler und prüfen Sie den Feldwert, bevor Sie Ergebnisse
    anzeigen.
animation:
  video: /assets/img/animations/4abf52d06bfbc5dcb082eca3-de.mp4
  poster: /assets/img/animations/4abf52d06bfbc5dcb082eca3-de.poster.webp
  width: 800
  height: 450
  alt: "Ein Ablauf mit vier Schritten zeigt, wo Async OnSave in den App-Einstellungen aktiviert wird, wie der Handler ein Promise zurueckgibt, wie Speichern bei Validierungsfehlern gestoppt wird und wie Timeout oder Hintergrundverarbeitung behandelt werden."
---

## TL;DR

Modellgesteuerte Power Apps unterstützen asynchrone OnSave-Handler, die auf JavaScript-Promises warten, bevor ein Speichern abgeschlossen wird. Aktivieren Sie den Async-OnSave-Handler in den App-Einstellungen, geben Sie aus dem Handler ein Promise zurück und verwenden Sie preventDefaultOnError, um fehlgeschlagene Validierungen abzubrechen. Jedes Promise hat standardmässig ein Timeout von 10 Sekunden; disableAsyncTimeout entfernt es. OnChange wartet nicht auf Promises.

## Warum das wichtig ist

- Makers: Aktivieren Sie den Async-OnSave-Handler in den App-Einstellungen, geben Sie ein Promise zurück und rufen Sie preventDefaultOnError auf, damit fehlgeschlagene Validierungen das Speichern abbrechen.
- Makers: Halten Sie jedes Promise innerhalb des 10-Sekunden-Timeouts oder rufen Sie disableAsyncTimeout vor jedem await auf und verlagern Sie Arbeiten, die vom Speichern unabhängig sind, in Power Automate, Plug-ins oder Backend-Dienste.
- Admins/IT: Richten Sie für Hintergrundverarbeitung ausserhalb des Formularlebenszyklus Überwachung, Fehlerprotokollierung und Warnmeldungen ein, damit Ausfälle erkannt werden, die Nutzer nicht sehen.
