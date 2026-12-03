---
title: 'Dataverse Formelspalten vs berechnete Spalten: Was wählen?'
description: Ein praktischer Vergleich von Dataverse-Formelspalten und berechneten
  Spalten zu Ausdrucksmodell, Datentypen, Abhängigkeitsgrenzen, Sicherheit und Plug-in-Verfügbarkeit.
date: '2026-12-03T13:28:42Z'
author: news_editorial
lang: de
toc: false
tags:
- dataverse
- power-apps
- connectors
- roadmap
content_type: curated_summary
curation_id: 607847df7767a79d28fd054a
image:
  path: "/assets/img/curated/607847df7767a79d28fd054a.png"
  alt: 'News-Karte: Power Fx formulas or the calculated column designer? Both are
    read-only and evaluated at retrieval time.'
permalink: "/de/posts/dataverse-formula-columns-vs-calculated-columns-which-to-choose-607847df/"
translation_url: "/en/posts/dataverse-formula-columns-vs-calculated-columns-which-to-choose-607847df/"
source_url: https://softchief.com/dataverse-formula-columns-vs-calculated-columns/
source_site_url: https://softchief.com/
source_title: 'Dataverse Formula Columns vs Calculated Columns: How to Choose the
  Right Business Logic Approach'
source_name: Softchief Technologies
source_language: en
source_language_name: English
source_author: Softchief Author
source_published_at: '2026-12-03'
source_type: article
faq:
- question: Warum kann eine Dataverse-Formelspalte keinen Währungswert ausgeben?
  answer: Laut Quelle vom 03.12.2026 ist Währung derzeit kein unterstützter Datentyp
    für Formelspalten. Für einen Währungswert ist eine berechnete Spalte geeignet.
- question: Sind Dataverse-Formelspalten in der Retrieve-Plug-in-Pipeline verfügbar?
  answer: Nein. Die Quelle besagt, dass Werte von Formelspalten in der Retrieve-Plug-in-Pipeline
    nicht als berechnete Werte verfügbar sind, Werte berechneter Spalten hingegen
    schon.
- question: Welche Abhängigkeitsgrenzen gelten für Formel- und berechnete Spalten
    in Dataverse?
  answer: Die Quelle nennt für Formelspalten eine maximale Abhängigkeitstiefe von
    10 und ein Ausdruckslimit von 1.000 Zeichen, für berechnete Spalten eine maximale
    Kette von fünf.
---

## TL;DR

Formelspalten in Dataverse nutzen Power Fx mit Funktionen wie If, Switch und DateAdd, während berechnete Spalten über einen Editor mit Bedingung und Aktion arbeiten und Verweise auf übergeordnete Tabellen erlauben. Laut Quelle vom 03.12.2026 unterstützen Formelspalten Währung derzeit nicht als Ausgabetyp und sind nicht in der Retrieve-Plug-in-Pipeline verfügbar, wo nur Werte berechneter Spalten erscheinen. Beide sind schreibgeschützt und werden beim Abruf in Echtzeit berechnet.

## Warum das wichtig ist

- Makers: Wählt eine Formelspalte, wenn Power Fx-Logik nötig ist, prüft aber zuerst die unterstützten Datentypen, da Währung dort derzeit nicht verfügbar ist.
- Admins/IT: Prüft die Spalten- und Quellspaltensicherheit abgeleiteter Werte, da die Quelle angibt, dass diese mit einem Systembenutzerkonto ausgewertet werden und Daten indirekt offenlegen können.
- BI/Data teams: Testet abgeleitete Spalten mit realistischen Datenmengen; die Quelle nennt Grenzen von 10 Abhängigkeitsebenen und 1.000 Zeichen für Formeln sowie eine Kette von fünf berechneten Spalten.
- Leadership/Business: Wählt berechnete Spalten, wenn eine Plug-in-Integration den abgeleiteten Wert braucht, da Formelspalten in der Retrieve-Plug-in-Pipeline nicht verfügbar sind.
