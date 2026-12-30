---
title: Power Platform-Lösungen per pac CLI massenweise exportieren
description: Ein Beitrag vom 30.12.2026 zeigt ein PowerShell-Skript, das mit pac env,
  pac solution list und pac solution export alle Lösungen einer Dataverse-Umgebung
  als unmanaged Zip-Dateien sichert.
date: '2026-12-30T13:30:30Z'
author: news_editorial
lang: de
toc: false
tags:
- dataverse
- power-apps
- power-automate
content_type: curated_summary
curation_id: 7656ec11bf2c9c18ecb3b36a
image:
  path: "/assets/img/curated/7656ec11bf2c9c18ecb3b36a.png"
  alt: 'News-Karte: A PowerShell script built on pac CLI exports every solution from
    a Dataverse environment in one run.'
permalink: "/de/posts/bulk-export-power-platform-solutions-with-a-pac-cli-powershell-script-7656ec11/"
translation_url: "/en/posts/bulk-export-power-platform-solutions-with-a-pac-cli-powershell-script-7656ec11/"
source_url: https://flali.hatenablog.com/entry/pacSolutionDownloads
source_site_url: https://flali.hatenablog.com/
source_title: "【Power Platform】Power Platform CLIでソリューションを一括ダウンロード"
source_name: ふらりのメモ書き
source_language: ja
source_language_name: ja
source_author: flali
source_published_at: '2026-12-30'
source_type: article
faq:
- question: Welche pac-Befehle nutzt das Skript für den Massenexport von Lösungen?
  answer: pac env list und pac env who für die Umgebungen, pac solution list als JSON-Inventar
    und pac solution export für jede Lösung einzeln.
- question: Muss ich mich vor dem Ausführen des Lösungsexport-Skripts in PowerShell
    extra authentifizieren?
  answer: Ja, das Skript setzt die Anmeldung über die Power Platform Tools-Erweiterung
    in VS Code voraus, daher braucht reines PowerShell einen eigenen Authentifizierungsbefehl.
- question: Wo werden die als unmanaged exportierten Solution-Zip-Dateien gespeichert?
  answer: In einem nach der Umgebung benannten Unterordner unter C:\SolutionBackups,
    wobei für Ordnernamen unzulässige Zeichen durch Unterstriche ersetzt werden.
animation:
  video: /assets/img/animations/7656ec11bf2c9c18ecb3b36a-de.mp4
  poster: /assets/img/animations/7656ec11bf2c9c18ecb3b36a-de.poster.webp
  width: 800
  height: 450
  alt: "Das Diagramm zeigt den Ablauf fuer den Massenexport: Dataverse-Umgebungen auflisten, Loesungen als JSON lesen und dann jede Loesung als unmanaged Zip unter C SolutionBackups exportieren."
---

## TL;DR

Ein Beitrag vom 30.12.2026 stellt ein PowerShell-Skript vor, das Lösungen einer Dataverse-Umgebung über die Power Platform CLI exportiert. Es listet Umgebungen mit pac env list, liest die Lösungen als JSON mit pac solution list und führt pac solution export mit --managed false aus, wobei die Zip-Dateien in einem Ordner pro Umgebung unter C:\\SolutionBackups landen. Die Authentifizierung setzt die Power Platform Tools-Erweiterung in VS Code voraus.

## Warum das wichtig ist

- Maker: Das Skript als Vorlage nutzen, um vor einem Umgebungsumzug alle Lösungen zu sichern; der Autor will künftige Apps und Cloud-Flows von Anfang an in Lösungen anlegen, weil nichtlösungsgebundene Objekte die Migration mühsam machten.
- Admins/IT: Da die Authentifizierung über die Power Platform Tools-Erweiterung in VS Code vorausgesetzt wird, in reinem PowerShell zusätzlich einen pac auth Schritt einplanen; auf die UTF-8-Konsolenumstellung achten, damit japanische Umgebungsnamen lesbar bleiben.
