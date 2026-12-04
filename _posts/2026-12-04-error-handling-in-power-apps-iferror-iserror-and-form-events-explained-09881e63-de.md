---
title: 'Fehlerbehandlung in Power Apps: IfError, IsError und Formular-Events erklärt'
description: Stefan Riedel zeigt, wie IfError, IsError und IsBlankOrError Fehler in
  Power Apps abfangen, wie OnSuccess und OnFailure Formulare absichern und warum ohne
  Transaktionen eine Bereinigung nötig ist.
date: '2026-12-04T01:39:36Z'
author: news_editorial
lang: de
toc: false
tags:
- power-apps
- connectors
content_type: curated_summary
curation_id: '09881e63223da21514ca8a3e'
image:
  path: "/assets/img/curated/09881e63223da21514ca8a3e.png"
  alt: 'News-Karte: Power Apps has no built-in transactions, so every Patch and connector
    call needs its own error handling.'
permalink: "/de/posts/error-handling-in-power-apps-iferror-iserror-and-form-events-explained-09881e63/"
translation_url: "/en/posts/error-handling-in-power-apps-iferror-iserror-and-form-events-explained-09881e63/"
source_url: https://www.mvptreff.de/2026/12/04/fehlerbehandlung-in-power-apps/
source_site_url: https://www.mvptreff.de/
source_title: Fehlerbehandlung in Power Apps
source_name: MVPTreff
source_language: de
source_language_name: Deutsch
source_author: Stefan Riedel
source_published_at: '2026-12-04'
source_type: article
faq:
- question: Wie funktioniert IfError in Power Apps?
  answer: Wenn ein Ausdruck in IfError fehlschlägt, läuft der Code im zweiten Parameter
    an; so lässt sich etwa eine Variable auf Blank setzen und danach prüfen.
- question: Was machen OnSuccess und OnFailure bei einem Formular in Power Apps?
  answer: 'Sie feuern nach SubmitForm: OnSuccess dient Folgeaktionen bei Erfolg, während
    OnFailure Code für Aufräumarbeiten enthält, wenn die Datenquelle den Versand ablehnt.'
- question: Unterstützt Power Fx Transaktionen für mehrere Patch-Aufrufe?
  answer: Nein, Power Fx kennt keine Transaktionen, daher müssen Maker bereits geschriebene
    Daten selbst bereinigen, zum Beispiel über LastSubmit den Datensatz finden und
    löschen.
animation:
  video: /assets/img/animations/09881e63223da21514ca8a3e-de.mp4
  poster: /assets/img/animations/09881e63223da21514ca8a3e-de.poster.webp
  width: 800
  height: 450
  alt: "Eine Abfolge mit vier Schritten zeigt die Fehlerbehandlung in Power Apps: Patch oder Connector-Aufrufe absichern, ein Formular senden, OnSuccess oder OnFailure ausfuehren und dann mit gespeicherten Ergebnissen oder LastSubmit bereinigen."
---

## TL;DR

Stefan Riedel zeigt, wie Power Apps Entwickler Fehler mit IfError, IsError und IsBlankOrError behandeln, Patch- und Connector-Aufrufe absichern und die Formular-Events OnSuccess und OnFailure nutzen. Da Power Fx keine Transaktionen kennt, empfiehlt er Schreibvorgänge zu sequenzieren, Ergebnisse in Variablen zu speichern, LastSubmit zu verwenden und Daten bei Fehlern zu bereinigen.

## Warum das wichtig ist

- Makers: Patch- und Connector-Aufrufe in IfError oder IsError kapseln, auf Formularen OnSuccess und OnFailure verwenden und Ergebnisse in Variablen oder über LastSubmit sichern, um fehlgeschlagene Mehrfach-Schreibvorgänge bereinigen zu können.
- Leadership/Business: Auch eine noch so kleine App kann zu einem der wichtigsten Tools des Unternehmens werden; ein fehlgeschlagener Schreibvorgang kann Daten inkonsistent hinterlassen, deshalb gehört Fehlerbehandlung von Anfang an in jede App.
