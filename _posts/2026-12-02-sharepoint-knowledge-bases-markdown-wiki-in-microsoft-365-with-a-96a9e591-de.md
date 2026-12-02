---
title: 'SharePoint-Wissensdatenbanken: Markdown-Wiki in Microsoft 365 mit Flow-Automatisierung'
description: 'Sven Sieverding stellt die neuen SharePoint-Wissensdatenbanken vor:
  Markdown in Dokumentbibliotheken, Editor im Browser, Import und Copilot-Start plus
  Power-Automate-Beispiel für Protokolle.'
date: '2026-12-02T13:37:01Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
- connectors
content_type: curated_summary
curation_id: 96a9e591c9fd1495df4d3f79
image:
  path: "/assets/img/curated/96a9e591c9fd1495df4d3f79.png"
  alt: 'News-Karte: SharePoint knowledge bases store Markdown in a document library,
    so Power Automate can write the wiki directly.'
permalink: "/de/posts/sharepoint-knowledge-bases-markdown-wiki-in-microsoft-365-with-a-96a9e591/"
translation_url: "/en/posts/sharepoint-knowledge-bases-markdown-wiki-in-microsoft-365-with-a-96a9e591/"
source_url: https://www.mvptreff.de/2026/12/02/sharepoint-wissensdatenbanken-wiki/
source_site_url: https://www.mvptreff.de/
source_title: SharePoint Wissensdatenbanken bieten modernes Wiki direkt in Microsoft
  365
source_name: MVPTreff
source_language: de
source_language_name: Deutsch
source_author: Sven Sieverding
source_published_at: '2026-12-02'
source_type: article
faq:
- question: Wie erstelle ich eine Wissensdatenbank in SharePoint?
  answer: Über das Neu-Menü einer SharePoint-Site den Eintrag Wissensdatenbank wählen,
    dann leer starten, Markdown-, Confluence- oder Wiki-Inhalte importieren oder Copilot
    eine Struktur erzeugen lassen.
- question: Kann Power Automate Protokolle automatisch in einer SharePoint-Wissensdatenbank
    ablegen?
  answer: Ja, die Quelle skizziert einen Flow, der nach Besprechungsende über die
    Aktion Datei erstellen eine Markdown-Datei in der Bibliothek ablegt, etwa unter
    einem Artikel Protokolle.
- question: Warum taugt Microsoft Loop nicht als Wissensdatenbank für langfristiges
    Wissen?
  answer: Loop-Dateien haben ein komplexes Format, sind schwer zu migrieren und können
    an wechselnden Orten wie OneDrive oder SharePoint Embedded liegen, was langfristige
    Verwaltung erschwert.
animation:
  video: /assets/img/animations/96a9e591c9fd1495df4d3f79-de.mp4
  poster: /assets/img/animations/96a9e591c9fd1495df4d3f79-de.poster.webp
  width: 800
  height: 450
  alt: "Die Abfolge zeigt das Erstellen einer SharePoint-Wissensdatenbank ueber das Neu-Menue, die Auswahl von Wissensdatenbank und danach leer starten, Inhalte importieren oder Copilot fuer eine Struktur nutzen."
---

## TL;DR

Laut Quelle vom 02.12.2026 sind die neuen SharePoint-Wissensdatenbanken Dokumentbibliotheken mit Markdown-Dateien und einem einfachen Browser-Editor. Gegenüber Microsoft Loop bieten sie ein offenes, maschinenlesbares Format an einem zentralen Ort. Ein Power-Automate-Flow kann Protokolle über die Aktion Datei erstellen als Markdown ablegen; die Verfügbarkeit im Neu-Menü ist je Tenant zu prüfen.

## Warum das wichtig ist

- Makers: Prüft, ob der Eintrag Wissensdatenbank im Neu-Menü eurer SharePoint-Site auftaucht, und legt Protokolle per Flow-Aktion Datei erstellen als Markdown ab, weil sich Loop-Dateien kaum automatisiert erzeugen lassen.
- Admins/IT: Behaltet im Blick, wo Loop-Inhalte tatsächlich liegen, denn beruht ein Arbeitsbereich auf dem OneDrive ausgeschiedener Personen, kann Wissen verloren gehen, während Wissensdatenbanken zentral in SharePoint liegen.
- Leadership/Business: Legt für Wissen, das Jahre leben soll, Format und Ablageort früh fest, weil Übertragbarkeit und maschinelle Lesbarkeit spätere Migration und Automatisierung bestimmen.
