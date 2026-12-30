---
title: Dataverse-Virtualtabellen greifen auf externe Daten ohne Replikation zu
description: Dataverse-Virtualtabellen stellen externe Datensätze über eine Dataverse-Tabellenoberfläche
  in Power Apps bereit, während das Quellsystem Eigentümer der Daten bleibt.
date: '2026-12-30T07:31:32Z'
author: news_editorial
lang: de
toc: false
tags:
- dataverse
- power-apps
- connectors
content_type: curated_summary
curation_id: da9a431a6446068468b9083a
image:
  path: "/assets/img/curated/da9a431a6446068468b9083a.png"
  alt: 'News-Karte: Dataverse virtual tables expose external records without replicating
    them.'
permalink: "/de/posts/dataverse-virtual-tables-expose-external-data-without-replication-da9a431a/"
translation_url: "/en/posts/dataverse-virtual-tables-expose-external-data-without-replication-da9a431a/"
source_url: https://softchief.com/dataverse-virtual-tables-external-data/
source_site_url: https://softchief.com/
source_title: 'Dataverse Virtual Tables: How to Access External Data Without Replicating
  It into Dataverse'
source_name: Softchief Technologies
source_language: en
source_language_name: English
source_published_at: '2026-12-30'
source_type: article
faq:
- question: Wie greifen Dataverse-Virtualtabellen ohne Kopie auf Azure-SQL-Datensätze
    zu?
  answer: Ein konfigurierter SQL-Connector-Anbieter ruft Azure-SQL-Datensätze über
    die Dataverse-Tabellenoberfläche ab, während die SQL-Datenbank die tatsächlichen
    Datensätze behält.
- question: Welche Schemaanforderungen gelten für eine Azure-SQL-Virtualtabelle in
    Power Apps?
  answer: Die Quelltabelle benötigt einen passenden Primärschlüssel, kompatible Datentypen
    und zugeordnete Anzeigefelder. Die Quelle nennt EquipmentId als Beispiel für eine
    eindeutige Kennung.
- question: Bieten Dataverse-Sicherheitsrollen eine zeilenbezogene Sicherheit für
    virtuelle Tabellen?
  answer: Dataverse-Rollen steuern den Zugriff auf virtuelle Tabellen und unterstützte
    Vorgänge, bieten aber nicht die vollständige zeilenbezogene Sicherheit standardmäßiger
    benutzerbezogener Tabellen.
---

## TL;DR

Dataverse-Virtualtabellen stellen Datensätze aus Quellen wie Azure SQL über eine Dataverse-Tabellenoberfläche bereit, ohne die zugrunde liegenden Daten in Dataverse zu kopieren. Die Quelle beschreibt Anbieter, Schemaanforderungen, unterstützte Vorgänge, Sicherheitsgrenzen, Laufzeitabhängigkeiten und Fälle, in denen Replikation geeigneter sein kann.

## Warum das wichtig ist

- Makers: Prüft Anbieter, Primärschlüssel, Datentypen und unterstützte Vorgänge, bevor ihr eine virtuelle Tabelle in eine modellgesteuerte App aufnehmt.
- Admins/IT: Prüft Authentifizierung und gemeinsam verwendete Verbindungen, weil Dataverse-Rollen allein möglicherweise keine zeilenbezogene Filterung in der Quelle gewährleisten.
- BI/Data teams: Testet Filtern, Sortieren, Seitennavigation und Verfügbarkeit gegen die externe Quelle, weil Leistung von Anbieter, Netzwerk und Datenbank abhängt.
