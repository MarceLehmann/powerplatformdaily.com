---
title: 'Microsoft Fabric and Logic Apps: when data triggers business processes'
description: 'Per source of 2026-12-05: Fabric Real-Time Intelligence spots low stock
  via Activator; a pipeline HTTP call starts a Logic Apps reorder process.'
date: '2026-12-05T19:42:37Z'
author: news_editorial
lang: en
toc: false
tags:
- fabric
- connectors
content_type: curated_summary
curation_id: 376c0989bda9c8b7e62c3846
image:
  path: "/assets/img/curated/376c0989bda9c8b7e62c3846.png"
  alt: 'News card: Fabric Real-Time Intelligence spots the event, Logic Apps turns
    it into a business process.'
permalink: "/en/posts/microsoft-fabric-and-logic-apps-when-data-triggers-business-processes-376c0989/"
translation_url: "/de/posts/microsoft-fabric-and-logic-apps-when-data-triggers-business-processes-376c0989/"
source_url: https://www.mvptreff.de/2026/12/05/microsoft-fabric-und-logic-apps-hand-in-hand-wenn-daten-geschaeftsprozesse-ausloesen/
source_site_url: https://www.mvptreff.de/
source_title: 'Microsoft Fabric und Logic Apps Hand in Hand: Wenn Daten Geschäftsprozesse
  auslösen'
source_name: MVPTreff
source_language: de
source_language_name: Deutsch
source_author: Sebastian Meyer
source_published_at: '2026-12-05'
source_type: article
faq:
- question: How does Fabric Activator trigger a Logic Apps workflow?
  answer: An Activator rule on the Stock Item object starts a Fabric pipeline when
    inventory drops below the threshold, and the pipeline calls the Logic App over
    HTTP.
- question: Where do filtered Eventstream events get stored in Microsoft Fabric?
  answer: Each event type goes to its own Event Store, which is an Eventhouse with
    a KQL database built for streaming data and KQL queries.
- question: What happens when a Fabric pipeline call to Logic Apps fails?
  answer: Run history shows whether the trigger or the HTTP call failed; after fixing
    the cause, the Rerun option starts the run again.
animation:
  video: /assets/img/animations/376c0989bda9c8b7e62c3846-en.mp4
  poster: /assets/img/animations/376c0989bda9c8b7e62c3846-en.poster.webp
  width: 800
  height: 450
  alt: "Inventory events enter a Fabric Eventstream, an Activator rule on Stock Item detects stock under 20, a Fabric pipeline starts, and an HTTP call triggers a Logic App reorder process."
---

## TL;DR

In a demo published on 2026-12-05, a simulated coffee chain sends order, telemetry and inventory events into a Fabric Eventstream; filtered event stores hold each type in KQL-backed Eventhouses. A Fabric Activator rule on Stock Item fires when stock falls under 20, starts a pipeline, which calls a Logic App over HTTP to trigger stock reorder in the ERP.

## Why it matters

- BI/Data teams: add an Activator rule on the inventory stream so a drop below the threshold starts a pipeline instead of waiting for someone to notice a report.
- Makers: wire the pipeline to Logic Apps over HTTP and pass store ID, item and a Requested by value so the existing reorder process runs on its own.
- Admins/IT: read run history on both platforms to see which step failed, fix it and rerun failed activations.
