---
title: Dataverse-Entwicklerumgebungen mit GitHub Copilot sichern und wiederherstellen
description: Laut Quelle vom 10.12.2026 streicht Microsoft den Power Apps Developer
  Plan; unmanaged Developer-Umgebungen werden ab 15.12.2026 gesperrt. Gratis-Skills
  sichern Dataverse-Umgebungen in GitHub.
date: '2026-12-10T19:21:30Z'
author: news_editorial
lang: de
toc: false
tags:
- power-apps
- dataverse
- licensing
content_type: curated_summary
curation_id: '099514e07911b8548d36b44f'
image:
  path: "/assets/img/curated/099514e07911b8548d36b44f.png"
  alt: 'News-Karte: Your free developer environment is being retired. Back it up to
    a private GitHub repo and restore it on demand.'
permalink: "/de/posts/back-up-and-restore-dataverse-developer-environments-with-github-099514e0/"
translation_url: "/en/posts/back-up-and-restore-dataverse-developer-environments-with-github-099514e0/"
source_url: https://readyxrm.blog/2026/12/10/backup-restore-dataverse-developer-environments-github-copilot/
source_site_url: https://readyxrm.blog/
source_title: Back up and restore Dataverse developer environments with GitHub Copilot
source_name: The ReadyXRM Blog
source_language: en
source_language_name: English
source_author: Nick Doelman
source_published_at: '2026-12-10'
source_type: article
faq:
- question: Wann werden unmanaged Dataverse Developer-Umgebungen gesperrt und gelöscht?
  answer: Der Quelle zufolge beginnen die Sperrungen am 15.12.2026 und die Löschungen
    am 15.01.2027. Aktiviertes Managed Environments schützt die Umgebung.
- question: Was sichern die dv-backup- und dv-restore-Skills genau mit?
  answer: Sie sichern unmanaged Lösungen, Tabellendaten, Einstellungen und die Power
    Pages-Seite in ein privates Repo. Managed Lösungen und Dateien über 50 MB werden
    übersprungen.
- question: Welche Schritte bleiben nach einem dv-restore manuell zu erledigen?
  answer: Verbindungsreferenzen binden und Flows einschalten, Benutzererstellung und
    Datenschritt erneut ausführen, Sicherheitsrollen zuweisen und die Power Pages-Seite
    aktivieren.
animation:
  video: /assets/img/animations/099514e07911b8548d36b44f-de.mp4
  poster: /assets/img/animations/099514e07911b8548d36b44f-de.poster.webp
  width: 800
  height: 450
  alt: "Die Abfolge zeigt das Pruefen einer unmanaged Developer-Umgebung, das Sichern mit dv-backup in ein privates GitHub-Repo, das Wiederherstellen mit dv-restore in eine Sandbox und danach die manuellen Nacharbeiten."
---

## TL;DR

Laut Quelle vom 10.12.2026 beendet Microsoft den Power Apps Developer Plan: unmanaged Developer-Umgebungen werden ab 15.12.2026 gesperrt und ab 15.01.2027 gelöscht. Die Gratis-Skills dv-backup und dv-restore nutzen GitHub Copilot CLI und Power Platform Tools, um Lösungen, Daten und eine Power Pages-Seite in ein privates GitHub-Repo zu sichern. Im Test des Autors umfasste das Backup 64 Tabellen mit 1.152 Zeilen.

## Warum das wichtig ist

- Makers: prüfen, ob die eigene Developer-Umgebung unmanaged ist, sie mit den Gratis-Skills in ein privates GitHub-Repo sichern und zuerst einen Test-Restore durchführen.
- Admins/IT: Managed Environments aktivieren, wo Power Apps Premium, Power Automate Premium oder passende Dynamics 365-Lizenzierung vorliegt; Verbindungen werden nie gesichert.
- Leadership/Business: vor dem Löschstart am 15.01.2027 entscheiden, ob Premium-Lizenzierung die Umgebungen rettet oder gesicherte Umgebungen aufgegeben werden.
