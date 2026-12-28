---
title: 'Power Automate Select-Aktion: Arrays im Cloud Flow umformen, ohne Quellsysteme
  anzufassen'
description: 'Anleitung zur Select-Data-Operation in Power Automate: Felder umbenennen,
  SharePoint- und Salesforce-Systemspalten entfernen und Arrays direkt im Flow umformen.'
date: '2026-12-28T19:31:03Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
content_type: curated_summary
curation_id: 207efa1654d00a7a644a756a
image:
  path: "/assets/img/curated/207efa1654d00a7a644a756a.png"
  alt: 'News-Karte: Power Automate''s Select action reshapes arrays in your flow:
    rename fields, drop unneeded columns, leave source systems untouched.'
permalink: "/de/posts/power-automate-select-action-reshape-arrays-in-cloud-flows-without-207efa16/"
translation_url: "/en/posts/power-automate-select-action-reshape-arrays-in-cloud-flows-without-207efa16/"
source_url: https://charleslakes.com/2026/12/28/power-automate-cloud-flows-data-operations-array-transformation-w-select-action/
source_site_url: https://charleslakes.com/
source_title: 'Power Automate: Cloud Flows & Data Operations | Array Transformation
  w/ “Select” Action'
source_name: charleslakes.com
source_language: en
source_language_name: English
source_author: Charles
source_published_at: '2026-12-28'
source_type: article
faq:
- question: Wie benenne ich Spalten in der Select-Aktion von Power Automate um?
  answer: In der Select-Aktion tragen Sie links Ihren Wunschfeldnamen ein und ordnen
    rechts den Originalwert zu, optional mit Power-Automate-Funktionen.
- question: Ändert die Select-Aktion in Power Automate die Daten im Quellsystem?
  answer: Nein. Sie formt das Array nur innerhalb des Flows um, Daten und Struktur
    der Quellsysteme bleiben unverändert.
- question: Enthält das neue Array der Select-Aktion auch Spalten, die ich nicht zuordne?
  answer: Nein. Nur explizit angegebene Spalten landen im neuen Array; alles Unzugeordnete,
    auch Systemfelder, fehlt in der Ausgabe.
---

## TL;DR

Weil getrennte Teams die Salesforce- und SharePoint-Online-Modelle gebaut haben, sind die Spaltennamen inkonsistent und Systemfelder wie Author, Editor und Etag ballastieren die Datensätze; zwei Select-Aktionen unter Data Operations formen jedes Array direkt im Flow um: eigene Feldnamen, Bereinigung mit Power-Automate-Funktionen, und nur explizit zugeordnete Spalten bleiben übrig.

## Warum das wichtig ist

- Makers: Wenn rohe Arrays schlecht benannt sind oder unnötige Systemfelder enthalten, eine Select-Aktion pro Datensatz unter Data Operations hinzufügen, bevorzugte Feldnamen vergeben, Power-Automate-Funktionen bei der Zuweisung nutzen und nur explizit zugeordnete Spalten übernehmen, ohne die Quellsysteme zu ändern.
- Leadership/Business: Weil getrennte Teams die Salesforce- und SharePoint-Modelle ohne Abstimmung bauten, waren Spaltennamen inkonsistent; Namenskonventionen vor dem Build vereinbaren, damit Maker weniger Nacharbeit in Flows leisten.
