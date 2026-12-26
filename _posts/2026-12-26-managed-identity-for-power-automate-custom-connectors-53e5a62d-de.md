---
title: Managed Identity für benutzerdefinierte Power-Automate-Connectoren
description: Laut Quelle vom 25.12.2026 können benutzerdefinierte Connectoren Managed
  Identity statt eingebetteter Client-Geheimnisse nutzen. Ein Proxy-Muster unterstützt
  delegierte Authentifizierung.
date: '2026-12-26T05:00:37Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
- connectors
- licensing
content_type: curated_summary
curation_id: 53e5a62dc903d7a19bd9ccc7
image:
  path: "/assets/img/curated/53e5a62dc903d7a19bd9ccc7.png"
  alt: 'News-Karte: Power Automate custom connectors can use Managed Identity instead
    of embedded client secrets.'
permalink: "/de/posts/managed-identity-for-power-automate-custom-connectors-53e5a62d/"
translation_url: "/en/posts/managed-identity-for-power-automate-custom-connectors-53e5a62d/"
source_url: https://hajekj.net/2026/12/25/lets-talk-managed-identity-in-power-automate-connectors/
source_site_url: https://hajekj.net/
source_title: Let’s talk Managed Identity in Power Automate Connectors
source_name: Honza's Blarg
source_language: en
source_language_name: English
source_author: Jan Hajek
source_published_at: '2026-12-25'
source_updated_at: '2026-12-25'
source_type: article
faq:
- question: Wie verwendet ein benutzerdefinierter Power-Automate-Connector Managed
    Identity?
  answer: Laut Quelle vom 25.12.2026 verwendet der Connector ein umgebungsbezogenes
    Token als Client-Assertion statt eines eingebetteten Geheimnisses.
- question: Was bewirken flexible föderierte Anmeldedaten bei Connectoren über mehrere
    Umgebungen?
  answer: Die Quelle beschreibt sie als Vorschau mit Wildcards im Subject, wodurch
    wiederholte Vertrauenseinträge bei Umgebungswechseln reduziert werden können.
- question: Wie schützt der Authentifizierungsproxy delegierte Power-Automate-Flows?
  answer: Er validiert das Managed-Identity-Token, lässt ausgewählte Grant-Typen zu
    und ersetzt die Assertion vor der Weiterleitung durch ein eigenes Zertifikat oder
    eine eigene Managed Identity.
animation:
  video: /assets/img/animations/53e5a62dc903d7a19bd9ccc7-de.mp4
  poster: /assets/img/animations/53e5a62dc903d7a19bd9ccc7-de.poster.webp
  width: 800
  height: 450
  alt: "Drei Schritte zeigen einen Proxy-Ablauf fuer delegierte Authentifizierung: Managed-Identity-Token validieren, ausgewaehlte Grant-Typen zulassen und danach die Assertion vor dem Weiterleiten ersetzen."
---

## TL;DR

Laut Quelle vom 25.12.2026 unterstützen benutzerdefinierte Power-Automate-Connectoren Managed Identity als Alternative zu eingebetteten Client-Geheimnissen. Der Leitfaden beschreibt umgebungsabhängige Connector-IDs, Aussteller föderierter Anmeldedaten, das Limit von 20 Anmeldedaten, flexible Anmeldedaten als Vorschau und ein Proxy-Muster für delegierte Authentifizierung.

## Warum das wichtig ist

- Makers: Richtet Managed Identity nach der beschriebenen Connector-Anleitung ein und prüft die eindeutige Connector-ID je Umgebung, weil sie im Subject-Claim verwendet wird.
- Admins/IT: Behandelt flexible Anmeldedaten laut Quelle vom 25.12.2026 als Vorschau und plant die Aussteller je Mandant sowie das Limit von 20 föderierten Anmeldedaten ein. Der beschriebene Proxy kann sensible Schlüssel ausserhalb der Umgebung halten.
