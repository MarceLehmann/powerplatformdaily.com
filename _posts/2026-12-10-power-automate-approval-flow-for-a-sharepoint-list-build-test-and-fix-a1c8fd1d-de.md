---
title: 'Genehmigungsflow für eine SharePoint-Liste mit Power Automate: Schritt für
  Schritt'
description: Laut Tutorial vom 9. Dezember 2026 sendet ein Power-Automate-Flow jedes
  neue SharePoint-Listenelement zur Genehmigung an den Vorgesetzten und schreibt das
  Ergebnis mit Kommentar in die Liste zurück.
date: '2026-12-10T07:20:30Z'
author: news_editorial
lang: de
toc: false
tags:
- power-automate
- connectors
- dataverse
- licensing
content_type: curated_summary
curation_id: a1c8fd1d4f2d49a6aa6c19c4
image:
  path: "/assets/img/curated/a1c8fd1d4f2d49a6aa6c19c4.png"
  alt: 'News-Karte: A Power Automate approval flow can send every new SharePoint list
    item to a manager and write Approve or Reject back to the list.'
permalink: "/de/posts/power-automate-approval-flow-for-a-sharepoint-list-build-test-and-fix-a1c8fd1d/"
translation_url: "/en/posts/power-automate-approval-flow-for-a-sharepoint-list-build-test-and-fix-a1c8fd1d/"
source_url: https://www.spguides.com/power-automate-approval-flow-sharepoint-list/
source_site_url: https://www.spguides.com/
source_title: Power Automate Approval Flow for a SharePoint List (Step by Step)
source_name: SPGuides
source_language: en
source_language_name: English
source_author: Bijay Kumar
source_published_at: '2026-12-09'
source_type: article
faq:
- question: Wie weise ich einer Power Automate-Genehmigung den Genehmiger aus einer
    SharePoint-Personspalte zu?
  answer: Wählen Sie das Zahnradsymbol neben Assigned to, dann Use dynamic content,
    und fügen Sie das E-Mail-Token der Personspalte wie Manager Email ein.
- question: Warum ergänzt Power Automate um meine Update item-Aktion eine For each-Schleife?
  answer: Weil Responses Comments aus dem Responses-Array stammt, fügt Power Automate
    eine For each-Schleife ein; bei einem Genehmiger läuft sie einmal und das Element
    wird einmal aktualisiert.
- question: Wie lange wartet eine Power Automate-Genehmigung auf eine Antwort, bevor
    sie abläuft?
  answer: Ein Flowlauf kann inklusive ausstehender Genehmigungen 30 Tage laufen, danach
    löst der wartende Genehmigungsschritt eine Zeitüberschreitung aus.
animation:
  video: /assets/img/animations/a1c8fd1d4f2d49a6aa6c19c4-de.mp4
  poster: /assets/img/animations/a1c8fd1d4f2d49a6aa6c19c4-de.poster.webp
  width: 800
  height: 450
  alt: "Ein neues SharePoint-Listenelement startet in Power Automate eine Genehmigung, das Ergebnis wird geprueft, das Element mit Kommentar als Approved oder Rejected aktualisiert, und der Anforderer erhaelt eine E-Mail."
---

## TL;DR

Ein Schritt-für-Schritt-Tutorial baut einen Genehmigungsflow für eine SharePoint-Liste mit dem Trigger Wenn ein Element erstellt wird, der Aktion Starten und auf eine Genehmigung warten (Erster Antwortender), einer Bedingung auf das Ergebnis, Update item in beiden Zweigen und einer Ergebnis-E-Mail auf. Im Test des Autors erschien die Anfrage nach rund 46 Sekunden unter Genehmigungen, und ein Lauf kann 30 Tage auf eine Antwort warten.

## Warum das wichtig ist

- Makers: Dem Muster aus Trigger, Genehmigungsaktion, Bedingung auf das Ergebnis und Update item in beiden Zweigen folgen; Approve braucht ein grosses A, sonst landet jede Anfrage im No-Zweig.
- Admins/IT: Der Genehmigungs-Connector ist ein Standard-Connector, Genehmigungen liegen in Dataverse, und ein Flow kann 30 Tage auf eine Antwort warten.
- Leadership/Business: Genehmiger können per Outlook, in Teams oder im Genehmigungscenter antworten, wo es ihnen gerade passt.
