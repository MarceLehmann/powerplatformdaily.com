---
title: Gesperrte SharePoint-Dateien in Power Automate mit Do Until verarbeiten
description: Eine Power-Automate-Logik wiederholt SharePoint-Metadatenupdates nach
  einer Dateisperre und prüft vor dem Fortfahren den Status 423.
date: '2027-01-01T05:01:02Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
- connectors
content_type: curated_summary
curation_id: 798bf816d64240cb0f597e00
image:
  path: "/assets/img/curated/798bf816d64240cb0f597e00.png"
  alt: 'News-Karte: Power Automate can retry SharePoint metadata updates while a file
    is locked.'
permalink: "/de/posts/handle-locked-sharepoint-files-in-power-automate-with-do-until-798bf816/"
translation_url: "/en/posts/handle-locked-sharepoint-files-in-power-automate-with-do-until-798bf816/"
source_url: https://veronicageek.com/2026/powerautomate-error-filename-is-locked/
source_site_url: https://veronicageek.com/
source_title: 'Power Automate Error: FileName is locked for shared use by'
source_name: Veronique's Blog
source_language: en
source_language_name: English
source_author: Veronique Lengelle
source_published_at: '2026-12-31'
source_type: article
faq:
- question: Wie wiederholt Power Automate ein SharePoint-Metadatenupdate nach einer
    Dateisperre?
  answer: Verwendet eine boolesche Variable in einer Do-Until-Schleife, wiederholt
    das SharePoint-Update und wartet zwischen den Versuchen eine Minute.
- question: Was bedeutet der SharePoint-Status 423 in diesem Power-Automate-Muster?
  answer: Status 423 bedeutet, dass die Datei weiterhin gesperrt ist. Deshalb bleibt
    die Sperrvariable wahr und der Flow versucht das Update erneut.
- question: Warum bleibt eine SharePoint-Datei nach dem Schreiben durch Power Automate
    gesperrt?
  answer: SharePoint kann die Datei noch im Co-Authoring-Modus sehen, sodass eine
    Metadatenänderung wie eine Bearbeitung der Datei behandelt wird.
animation:
  video: /assets/img/animations/798bf816d64240cb0f597e00-de.mp4
  poster: /assets/img/animations/798bf816d64240cb0f597e00-de.poster.webp
  width: 800
  height: 450
  alt: "Ein Power-Automate-Flow setzt eine boolesche Sperrvariable, wiederholt ein SharePoint-Metadatenupdate in Do Until, pruift Status 423 und wartet eine Minute bis zum naechsten Versuch, bis die Sperre aufgehoben ist."
---

## TL;DR

Ein Power-Automate-Flow kann eine boolesche Variable und eine Do-Until-Schleife verwenden, um ein SharePoint-Metadatenupdate bei Status 423 zu wiederholen. Die Logik nutzt ein 30-Minuten-Timeout, eine Pause von einer Minute und Configure After für erfolgreiche und fehlgeschlagene Aktionen.

## Warum das wichtig ist

- Makers: Ergänzt eine boolesche Sperrvariable und eine Do-Until-Schleife um das SharePoint-Metadatenupdate, weil die Dateizusammenarbeit nach abgeschlossenen Flow-Aktionen weiterlaufen kann.
- Makers: Prüft auf Status 423, wartet zwischen den Versuchen eine Minute und konfiguriert die Variablenaktion für erfolgreiche sowie fehlgeschlagene vorherige Aktionen.
- Admins/IT: Beachtet Einschränkungen beim Timing von Connectors und das konfigurierte 30-Minuten-Timeout, wenn neu erstellte Dateien verarbeitet werden.
