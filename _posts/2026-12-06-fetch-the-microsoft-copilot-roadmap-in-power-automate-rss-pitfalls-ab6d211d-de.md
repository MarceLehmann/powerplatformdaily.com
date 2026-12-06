---
title: 'Microsoft Copilot Roadmap in Power Automate abrufen: RSS-Fallstricke und die
  bessere REST-API'
description: Laut Quelle vom 06.12.2026 stopft der RSS-Feed der Copilot Roadmap alle
  Einteilungen in ein categories-Feld, während die REST-API Produkte und Status als
  eigene Felder liefert.
date: '2026-12-06T13:23:57Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
- roadmap
content_type: curated_summary
curation_id: ab6d211dd9e7053d501261eb
image:
  path: "/assets/img/curated/ab6d211dd9e7053d501261eb.png"
  alt: 'News-Karte: Power Automate can pull the Microsoft Copilot Roadmap from a REST
    API, skipping messy RSS categories.'
permalink: "/de/posts/fetch-the-microsoft-copilot-roadmap-in-power-automate-rss-pitfalls-ab6d211d/"
translation_url: "/en/posts/fetch-the-microsoft-copilot-roadmap-in-power-automate-rss-pitfalls-ab6d211d/"
source_url: https://flali.hatenablog.com/entry/MicrosoftCopilotRoadmapRSS
source_site_url: https://flali.hatenablog.com/
source_title: "【Power Automate】Microsoft Copilot Roadmap の RSS を取得してみる"
source_name: ふらりのメモ書き
source_language: ja
source_language_name: ja
source_author: flali
source_published_at: '2026-12-06'
source_type: article
faq:
- question: Welcher Endpunkt liefert die Copilot Roadmap als strukturierte Felder?
  answer: Der releasecommunications-v2-m365-Endpunkt, laut Quelle mit cloudInstances,
    platforms, releaseRings, products und status als getrennten Feldern.
- question: Wie zerlege ich das categories-Feld im RSS-Feed der Copilot Roadmap?
  answer: Laut Quelle bräuchten Sie eine vorgehaltene Produktliste, was kaum wartbar
    ist, weil sich Produktnamen häufig ändern; die REST-API ist der bessere Weg.
- question: Was ist aus den Power Platform Release Plans geworden?
  answer: Laut Quelle vom 06.12.2026 wurden sie eingestellt; die Informationen stehen
    jetzt in der Microsoft Copilot Roadmap, früher AI at Work roadmap.
---

## TL;DR

Laut Quelle vom 06.12.2026 sind die eingestellten Release Plans von Dynamics 365 und Power Platform in der Microsoft Copilot Roadmap aufgegangen. Deren RSS-Feed lässt sich in Power Automate gut abrufen, drückt Status, Plattform und Produkt aber in ein einziges categories-Feld. Die vom Autor getestete REST-API liefert cloudInstances, platforms, releaseRings, products und status als getrennte Felder und macht das Parsen deutlich einfacher.

## Warum das wichtig ist

- Makers: Rufen Sie die Roadmap in Power Automate über die releasecommunications-REST-API ab statt über die RSS-Aktion, denn Felder wie products, status und platforms kommen getrennt und brechen nicht bei jeder Produktumbenennung.
- Admins/IT: Beachten Sie, dass die Release Plans von Dynamics 365 und Power Platform eingestellt wurden, und verweisen Sie alle, die kommende Funktionen verfolgen, auf die Microsoft Copilot Roadmap als neue Anlaufstelle.
