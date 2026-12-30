---
title: Dataverse virtual tables expose external data without replication
description: Dataverse virtual tables let Power Apps access external records through
  a Dataverse table interface while the source system retains ownership of the data.
date: '2026-12-30T07:31:32Z'
author: news_editorial
lang: en
toc: false
tags:
- dataverse
- power-apps
- connectors
content_type: curated_summary
curation_id: da9a431a6446068468b9083a
image:
  path: "/assets/img/curated/da9a431a6446068468b9083a.png"
  alt: 'News card: Dataverse virtual tables expose external records without replicating
    them.'
permalink: "/en/posts/dataverse-virtual-tables-expose-external-data-without-replication-da9a431a/"
translation_url: "/de/posts/dataverse-virtual-tables-expose-external-data-without-replication-da9a431a/"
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
- question: How do Dataverse virtual tables access Azure SQL records without copying
    them?
  answer: A configured SQL virtual connector provider retrieves Azure SQL records
    through the Dataverse table interface while the SQL database retains the actual
    records.
- question: Which schema requirements matter when creating an Azure SQL virtual table
    in Power Apps?
  answer: The source table needs an appropriate primary key, compatible data types
    and mapped display fields. The article identifies EquipmentId as a unique identifier
    example.
- question: Do Dataverse security roles provide row-level security for virtual table
    records?
  answer: Dataverse roles control virtual table access and supported operations, but
    they do not provide the complete row-level security of standard user-owned tables.
---

## TL;DR

Dataverse virtual tables expose records from sources such as Azure SQL through a Dataverse table interface, without copying the underlying records into Dataverse. The source explains provider choices, schema requirements, supported operations, security boundaries, performance dependencies and when replication may be more suitable.

## Why it matters

- Makers: Validate the provider, primary key, data types and supported operations before adding a virtual table to a model-driven app.
- Admins/IT: Check how external authentication and shared connections affect record access, because Dataverse roles alone may not provide source-level row filtering.
- BI/Data teams: Test filtering, sorting, paging and availability against the external source, because runtime performance depends on the provider, network and database.
