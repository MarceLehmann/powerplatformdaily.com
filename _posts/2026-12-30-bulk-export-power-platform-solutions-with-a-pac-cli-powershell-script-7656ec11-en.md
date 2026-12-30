---
title: Bulk export Power Platform solutions with a pac CLI PowerShell script
description: A memo published 2026-12-30 shares a PowerShell script that uses pac
  env list, pac solution list and pac solution export to download all solutions of
  a Dataverse environment as unmanaged zip files.
date: '2026-12-30T13:30:30Z'
author: news_editorial
lang: en
toc: false
tags:
- dataverse
- power-apps
- power-automate
content_type: curated_summary
curation_id: 7656ec11bf2c9c18ecb3b36a
image:
  path: "/assets/img/curated/7656ec11bf2c9c18ecb3b36a.png"
  alt: 'News card: A PowerShell script built on pac CLI exports every solution from
    a Dataverse environment in one run.'
permalink: "/en/posts/bulk-export-power-platform-solutions-with-a-pac-cli-powershell-script-7656ec11/"
translation_url: "/de/posts/bulk-export-power-platform-solutions-with-a-pac-cli-powershell-script-7656ec11/"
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
- question: Which pac commands does the sample script use to download solutions in
    bulk?
  answer: It uses pac env list and pac env who for the environments, pac solution
    list as a JSON inventory, and pac solution export once per solution.
- question: Do I need to sign in before running the solution export script in plain
    PowerShell?
  answer: Yes, the script presumes authentication already done in the VS Code Power
    Platform Tools extension, so plain PowerShell use needs a separate pac auth command
    first.
- question: Where are the exported solution zip files saved?
  answer: In a subfolder named after the environment under C:\SolutionBackups, exported
    as unmanaged solutions, with characters invalid in folder names replaced by underscores.
animation:
  video: /assets/img/animations/7656ec11bf2c9c18ecb3b36a-en.mp4
  poster: /assets/img/animations/7656ec11bf2c9c18ecb3b36a-en.poster.webp
  width: 800
  height: 450
  alt: "The diagram shows a bulk export flow: list Dataverse environments, read solutions as JSON, then export each solution as unmanaged zip files into a folder under C SolutionBackups."
---

## TL;DR

In a 2026-12-30 memo, the author shares a PowerShell script that bulk-exports every solution from a Dataverse environment with the Power Platform CLI. It lists environments with pac env list, reads solutions as JSON with pac solution list, then runs pac solution export with --managed false into a per-environment folder under C:\\SolutionBackups. Authentication is assumed through the Power Platform Tools extension in VS Code.

## Why it matters

- Makers: Adapt the shared script to back up all solutions before an environment move, and note the author&\#39;s plan to start future apps and cloud flows inside solutions after assets without solutions made migration painful.
- Admins/IT: The script assumes sign-in through the Power Platform Tools extension in VS Code, so add a pac auth step when running it in plain PowerShell, and watch the UTF-8 console handling that keeps Japanese environment names readable.
