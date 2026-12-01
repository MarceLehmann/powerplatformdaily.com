---
title: 'Power Apps: Filtern mit einer dedizierten Dataverse-Textspalte'
description: Eine dedizierte Dataverse-Spalte vom Typ Einzeiliger Text kann bei wachsenden
  Datenmengen mehr delegierbare Filteroptionen für Power Apps bieten.
date: '2026-11-30T19:23:54Z'
author: news_editorial
lang: de
toc: false
tags:
- power-apps
- dataverse
- power-automate
content_type: curated_summary
curation_id: f36a05dc6dbcad72185b008f
image:
  path: "/assets/img/curated/f36a05dc6dbcad72185b008f.png"
  alt: 'News-Karte: Use dedicated Dataverse text columns to improve delegable filtering
    in Power Apps.'
permalink: "/de/posts/improve-power-apps-filtering-with-a-dedicated-dataverse-text-column-f36a05dc/"
translation_url: "/en/posts/improve-power-apps-filtering-with-a-dedicated-dataverse-text-column-f36a05dc/"
source_url: https://charleslakes.com/2026/11/30/power-apps-dataverse-delegation-data-operations/
source_site_url: https://charleslakes.com/
source_title: 'Power Apps: Dataverse Delegation and Data Operations'
source_name: Charles Lakes
source_language: en
source_language_name: English
source_author: Charles
source_published_at: '2026-11-30'
source_type: article
faq:
- question: Wie kann eine Power Apps Canvas-App Dataverse-Datensätze zuverlässiger
    filtern?
  answer: Erstellt eine dedizierte Dataverse-Spalte vom Typ Einzeiliger Text und filtert
    dagegen, wenn ihre Vorgänge für die Abfrage delegierbar sind.
- question: Warum kann eine Textspalte beim Filtern besser als eine Dataverse-Auswahlspalte
    sein?
  answer: String-Vorgänge sind in einigen Fällen delegierbar, in denen Auswahlvorgänge
    nicht verfügbar sind, und bieten damit eine weitere Filtermöglichkeit.
- question: Wie soll Power Automate eine Dataverse-Spalte für die Delegierung befüllen?
  answer: Ein bestehender Power Automate-Cloudflow kopiert den aktuellen Wert aus
    der Zahlen- oder Auswahlspalte in die dedizierte Textspalte.
animation:
  video: /assets/img/animations/f36a05dc6dbcad72185b008f-de.mp4
  poster: /assets/img/animations/f36a05dc6dbcad72185b008f-de.poster.webp
  width: 800
  height: 450
  alt: "Die Abfolge zeigt das Erstellen einer dedizierten Dataverse-Spalte vom Typ Einzeiliger Text, das Kopieren von Zahlen oder Auswahlwerten mit einem bestehenden Power Automate-Cloudflow und das Filtern der Power Apps Canvas-App gegen diese Spalte."
---

## TL;DR

Für Power Apps mit Dataverse empfiehlt die Quelle eine dedizierte Spalte vom Typ Einzeiliger Text. Ein bestehender Power Automate-Cloudflow kopiert Werte aus Zahlen- oder Auswahlspalten dorthin. Die Canvas-App filtert dann gegen diese Spalte, wenn deren delegierbare Vorgänge besser zur Abfrage passen und nicht delegierbare Ergebnisse vermieden werden sollen.

## Warum das wichtig ist

- Makers: Prüft die delegierbaren Dataverse-Vorgänge für den benötigten Filter und verwendet eine dedizierte Textspalte, wenn sie die Abfrage besser unterstützt als Zahlen- oder Auswahlspalten.
- Makers: Befüllt die dedizierte Spalte über den bestehenden Power Automate-Cloudflow und blendet sie für Endnutzer aus, damit sie nur im Hintergrund zum Filtern dient.
- BI/Data teams: Berücksichtigt Delegierung beim Abfragedesign, weil Ergebnisse nicht delegierbarer Vorgänge bei wachsenden Datenmengen möglicherweise nicht zuverlässig sind.
