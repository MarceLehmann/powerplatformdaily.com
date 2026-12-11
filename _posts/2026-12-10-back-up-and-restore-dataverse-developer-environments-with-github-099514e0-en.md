---
title: Back up and restore Dataverse developer environments with GitHub Copilot
description: 'According to the source of 2026-12-10, Microsoft is retiring the Power
  Apps Developer Plan: unmanaged dev environments get suspended from December 15,
  2026. Free skills back it up to GitHub.'
date: '2026-12-10T19:21:30Z'
author: news_editorial
lang: en
toc: false
tags:
- power-apps
- dataverse
- licensing
content_type: curated_summary
curation_id: '099514e07911b8548d36b44f'
image:
  path: "/assets/img/curated/099514e07911b8548d36b44f.png"
  alt: 'News card: Your free developer environment is being retired. Back it up to
    a private GitHub repo and restore it on demand.'
permalink: "/en/posts/back-up-and-restore-dataverse-developer-environments-with-github-099514e0/"
translation_url: "/de/posts/back-up-and-restore-dataverse-developer-environments-with-github-099514e0/"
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
- question: When are unmanaged Dataverse developer environments suspended and deleted?
  answer: Per the source, suspensions of unmanaged developer environments start December
    15, 2026, and deletion begins January 15, 2027. Enabling Managed Environments
    protects an environment.
- question: What do the dv-backup and dv-restore skills actually copy?
  answer: They copy unmanaged solutions, table data, settings and the Power Pages
    site to a private GitHub repo. Managed solutions and files over 50 MB are skipped.
- question: Which steps remain manual after a dv-restore into a new environment?
  answer: Bind connection references and turn flows on, re-run user creation and the
    data step, assign security roles, and activate the Power Pages site with its URLs
    and settings.
animation:
  video: /assets/img/animations/099514e07911b8548d36b44f-en.mp4
  poster: /assets/img/animations/099514e07911b8548d36b44f-en.poster.webp
  width: 800
  height: 450
  alt: "Sequence shows checking an unmanaged developer environment, backing it up with dv-backup to a private GitHub repo, restoring with dv-restore to a sandbox, then completing manual post-restore tasks."
---

## TL;DR

According to the source of 2026-12-10, Microsoft is retiring the Power Apps Developer Plan: unmanaged developer environments get suspended from December 15, 2026, deleted from January 15, 2027. Free dv-backup and dv-restore skills use GitHub Copilot CLI to copy a Dataverse developer environment to a private GitHub repo and restore it to a sandbox. The author&\#39;s test backup covered 64 tables and 1,152 rows.

## Why it matters

- Makers: check whether your developer environment is unmanaged, back it up to a private GitHub repo with the free skills and run a test restore before December 15, 2026.
- Admins/IT: enable Managed Environments where Power Apps Premium, Power Automate Premium or qualifying Dynamics 365 licensing exists, and remember connections are never backed up.
- Leadership/Business: decide between funding premium licensing or retiring unmanaged developer environments before deletion starts January 15, 2027.
