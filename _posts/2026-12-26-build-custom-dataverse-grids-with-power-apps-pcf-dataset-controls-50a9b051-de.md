---
title: Eigene Dataverse-Raster mit PCF-Dataset-Steuerelementen in Power Apps erstellen
description: PCF-Dataset-Steuerelemente erm├╢glichen eigene Raster f├╝r komplexe Dataverse-Ansichten
  in modellgesteuerten Apps, mit Sortierung, Filterung, Paging und TypeScript-Rendering
  ├╝ber das Dataset der App.
date: '2026-12-26T13:30:35Z'
author: news_editorial
lang: de
toc: false
tags:
- power-apps
- dataverse
content_type: curated_summary
curation_id: 50a9b0512ec5fb3497793c95
image:
  path: "/assets/img/curated/50a9b0512ec5fb3497793c95.png"
  alt: 'News-Karte: PCF dataset controls let you build custom Dataverse grids that
    sort, filter and page like real business views.'
permalink: "/de/posts/build-custom-dataverse-grids-with-power-apps-pcf-dataset-controls-50a9b051/"
translation_url: "/en/posts/build-custom-dataverse-grids-with-power-apps-pcf-dataset-controls-50a9b051/"
source_url: https://softchief.com/power-apps-pcf-dataset-controls-custom-grids/
source_site_url: https://softchief.com/
source_title: 'Power Apps PCF Dataset Controls: Build Custom Grids for Complex Dataverse
  Views'
source_name: Softchief Technologies
source_language: en
source_language_name: English
source_author: Softchief Author
source_published_at: '2026-12-26'
source_type: article
faq:
- question: Wie binde ich eine Dataset-Eigenschaft im Manifest einer PCF-Komponente?
  answer: Im Manifest wird eine Eigenschaft vom Typ DataSet mit usage bound deklariert.
    Im Code liest die Komponente die Datens├ñtze dann ├╝ber context.parameters, zum
    Beispiel context.parameters.records.
- question: Warum zeigt mein eigenes PCF-Raster nach dem Sortieren im Browser die
    falsche Reihenfolge?
  answer: Clientseitiges Sortieren ordnet nur geladene Zeilen um. Stattdessen dataset.sorting
    setzen und dataset.refresh aufrufen; refresh setzt das Paging allerdings auf die
    erste Seite zur├╝ck.
- question: Wann lohnt sich ein eigenes PCF-Dataset-Raster statt des nativen Dataverse-Rasters?
  answer: Wenn Fachnutzer spezielle Darstellungen wie gesch├ñftsspezifische Kennzeichnungen,
    Gruppierungen oder eigene Interaktionen brauchen; f├╝r kleinere Layoutw├╝nsche
    ist das native Raster meist pflegeleichter.
animation:
  video: /assets/img/animations/50a9b0512ec5fb3497793c95-de.mp4
  poster: /assets/img/animations/50a9b0512ec5fb3497793c95-de.poster.webp
  width: 800
  height: 450
  alt: "Eine Abfolge in vier Schritten zeigt das Deklarieren einer DataSet-Eigenschaft im Manifest, das Lesen von Datensaetzen ueber context.parameters.records, Sortierung und Filterung mit dataset.refresh sowie Paging mit loadNextPage."
---

## TL;DR

PCF-Dataset-Steuerelemente erm├╢glichen eigene Raster f├╝r komplexe Dataverse-Ansichten in modellgesteuerten Power Apps. Eine Dataset-Eigenschaft wird im Manifest deklariert, die Datens├ñtze werden ├╝ber context.parameters.records mit getFormattedValue und sortedRecordIds gerendert. Sortierung und Filterung laufen ├╝ber das Dataset mit refresh, Paging ├╝ber loadNextPage, und refresh setzt Paging auf die erste Seite zur├╝ck. Clientseitige Gruppierung ersetzt keine serverseitige Aggregation.

## Warum das wichtig ist

- Makers: Eine wiederverwendbare Dataset-Eigenschaft binden, Spaltenmetadaten statt tabellenspezifischer Felder lesen, getFormattedValue f├╝r die Anzeige und sortedRecordIds f├╝r die Reihenfolge nutzen und updateView nicht als einmalige Initialisierung behandeln.
- Admins/IT: Eigene Raster vor dem Produktivbetrieb auf Barrierefreiheit, Tastaturnavigation, Lokalisierung und Leistung bei tausenden Datens├ñtzen pr├╝fen und Ereignis-Listener beim Zerst├╢ren freigeben.
- Leadership/Business: Build oder Buy anhand der Gesamtkosten bewerten, inklusive Lizenz und Support kommerzieller PCF-Raster, und gesch├ñftskritische Logik in Dataverse statt im clientseitigen JavaScript halten.
