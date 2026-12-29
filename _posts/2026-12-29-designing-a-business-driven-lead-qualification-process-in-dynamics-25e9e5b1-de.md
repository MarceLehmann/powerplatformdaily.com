---
title: Lead-Qualifizierung in Dynamics 365 Sales an realen Vertriebsregeln ausrichten
description: Laut Quelle vom 29.12.2026 lässt sich die Lead-Qualifizierung in Dynamics
  365 Sales mit eigenen Dataverse-Spalten, Geschäftsregeln, Lead-Scoring und Power-Automate-Flows
  abbilden.
date: '2026-12-29T07:31:20Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
- dataverse
- power-apps
content_type: curated_summary
curation_id: 25e9e5b10bd960d44524b94f
image:
  path: "/assets/img/curated/25e9e5b10bd960d44524b94f.png"
  alt: 'News-Karte: Design lead qualification in Dynamics 365 Sales around real business
    rules, not just mandatory fields.'
permalink: "/de/posts/designing-a-business-driven-lead-qualification-process-in-dynamics-25e9e5b1/"
translation_url: "/en/posts/designing-a-business-driven-lead-qualification-process-in-dynamics-25e9e5b1/"
source_url: https://softchief.com/dynamics-365-sales-lead-qualification/
source_site_url: https://softchief.com/
source_title: 'Dynamics 365 Sales: How to Design a Qualification Process for Leads
  That Reflects Real Business Rules'
source_name: Softchief Technologies
source_language: en
source_language_name: English
source_author: Softchief
source_published_at: '2026-12-29'
source_type: article
faq:
- question: Kann ein Lead in Dynamics 365 Sales nach der Qualifizierung in mehrere
    Opportunities überführt werden?
  answer: Ja, laut Quelle erlaubt das neue Qualifizierungserlebnis bis zu fünf Opportunities
    pro neu qualifiziertem Lead, wenn die entsprechende Konfiguration aktiviert ist.
- question: Welche Daten braucht Predictive Lead Scoring in Dynamics 365 Sales für
    den Aufbau des Modells?
  answer: Laut Microsoft sind mindestens 40 qualifizierte und 40 disqualifizierte
    Leads im gewählten Trainingszeitraum nötig; das Modell bewertet Leads von 0 bis
    100 mit einsehbaren Einflussfaktoren.
- question: Gilt eine Geschäftsregel in Dataverse auch bei Imports und Integrationen
    oder nur im Formular?
  answer: Nur der Entity-Bereich greift auf dem Server, damit sind Daten aus Imports,
    Integrationen und APIs abgedeckt; Formularbereiche wirken ausschließlich in den
    gewählten Formularen.
animation:
  video: /assets/img/animations/25e9e5b10bd960d44524b94f-de.mp4
  poster: /assets/img/animations/25e9e5b10bd960d44524b94f-de.poster.webp
  width: 800
  height: 450
  alt: "Ablauf zum Aufbau der Lead-Qualifizierung in Dynamics 365 Sales: Dataverse-Spalten anlegen, Geschäftsregeln im Entity-Bereich anwenden, Scoring und harte Bedingungen festlegen, dann Power Automate mit dem Lead-Trigger nutzen."
---

## TL;DR

Laut Quelle vom 29.12.2026 sollte die Lead-Qualifizierung in Dynamics 365 Sales echte Vertriebsregeln abbilden: eigene Dataverse-Spalten für Fit, Budget und Bereitschaft, Geschäftsregeln mit Entity-Bereich, ein beispielhaftes 100-Punkte-Scoring plus zwingende Bedingungen, Power-Automate-Flows auf dem Lead-Trigger und ein Qualifizierungserlebnis, das bis zu fünf Opportunities pro Lead anlegen kann.

## Warum das wichtig ist

- Makers: Qualifizierungslogik mit Dataverse-Geschäftsregeln im Entity-Bereich und Power-Automate-Flows auf dem Lead-Trigger bauen, Trigger filtern, um Schleifen zu vermeiden, denn asynchrone Flows erzwingen keine synchrone Validierung.
- Admins/IT: Einstellungen des neuen Qualifizierungserlebnisses und Feldzuordnungen prüfen, denn Konto-, Kontakt- und Opportunity-Erstellung kann automatisch oder durch Verkäufer erfolgen, und ein Lead kann ohne Opportunity als qualifiziert gelten.
- Leadership/Business: Zwingende Qualifizierungskriterien zuerst mit Vertrieb und Marketing festlegen, dann die beispielhaften 100-Punkte-Schwellen an realen Ergebnissen kalibrieren, damit ein hoher Score nie eine harte Regel aushebelt.
