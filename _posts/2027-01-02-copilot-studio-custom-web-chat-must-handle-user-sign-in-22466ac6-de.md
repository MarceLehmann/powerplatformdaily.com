---
title: 'Copilot Studio: Anmeldung im eigenen Web-Chat richtig fortsetzen'
description: Laut Quelle vom 01.01.2027 muss ein eigener Copilot Studio Web-Chat die
  Schaltfläche Connect verarbeiten. Die automatische Fortsetzung bleibt eine Vorschaufunktion.
date: '2027-01-02T07:31:01Z'
author: news_editorial
lang: de
toc: false
tags:
- copilot-studio
- connectors
content_type: curated_summary
curation_id: 22466ac69dc719b760d953f6
image:
  path: "/assets/img/curated/22466ac69dc719b760d953f6.png"
  alt: 'News-Karte: Custom Copilot Studio Web Chat can guide users through service
    sign-in.'
permalink: "/de/posts/copilot-studio-custom-web-chat-must-handle-user-sign-in-22466ac6/"
translation_url: "/en/posts/copilot-studio-custom-web-chat-must-handle-user-sign-in-22466ac6/"
source_url: https://flowaltdelete.ca/2027/01/01/claude-chat-titles-sift-spyware-ai-weekly-january-1-2027/
source_site_url: https://flowaltdelete.ca/
source_title: Copilot Studio custom Web Chat connection setup
source_name: Flow Alt Delete
source_language: en
source_language_name: English
source_author: Josh Cook
source_published_at: '2027-01-01'
source_type: article
faq:
- question: Wie muss ein eigener Copilot Studio Web-Chat die Schaltfläche Connect
    behandeln?
  answer: Die Chat-Oberfläche muss Connect verarbeiten, damit sich das Anmeldefenster
    öffnet, wenn der Agent eine Dienstverbindung benötigt.
- question: Ist die automatische Aufgabenfortsetzung nach der Anmeldung in eigenen
    Copilot Studio Canvas allgemein verfügbar?
  answer: Die automatische Fortsetzung nach der Anmeldung ist in eigenen Canvas als
    Vorschau gekennzeichnet. Die Quelle empfiehlt zu prüfen, ob der Agent die angegebene
    Aufgabe fortsetzt.
- question: Was sollte ein Copilot Studio Web-Chat tun, wenn jemand die Anmeldung
    abbricht?
  answer: Der Chat sollte einen erneuten Verbindungsversuch ermöglichen. Das Schliessen
    des Anmeldefensters bestätigt nicht, dass die Verbindung funktioniert hat.
---

## TL;DR

Laut Quelle vom 01.01.2027 muss ein eigener Copilot Studio Web-Chat die Schaltfläche Connect verarbeiten, wenn ein Agent eine neue Dienstverbindung benötigt. Die automatische Fortsetzung der bestehenden Aufgabe nach der Anmeldung ist als Vorschau gekennzeichnet. Schliesst jemand das Anmeldefenster, braucht der Chat einen erneuten Versuch.

## Warum das wichtig ist

- Makers: Verarbeitet Connect im eigenen Chat, damit Mitarbeitende das Anmeldefenster öffnen können, wenn der Agent eine Dienstverbindung benötigt.
- Makers: Prüft die automatische Fortsetzung als Vorschaufunktion und bietet einen erneuten Versuch an, weil ein geschlossenes Anmeldefenster die Aufgabe unterbrechen kann.
- Admins/IT: Testet den eingebetteten Chat mit erfolgreicher und abgebrochener Anmeldung, bevor ihn weitere Personen nutzen.
