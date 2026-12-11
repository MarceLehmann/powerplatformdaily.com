---
title: 'Power Automate approval flow for a SharePoint list: build, test and fix it
  step by step'
description: According to a 9 December 2026 tutorial, a flow with the Start and wait
  for an approval action sends each new SharePoint list item to a manager and writes
  Approve or Reject back to the list.
date: '2026-12-10T07:20:30Z'
author: news_editorial
lang: en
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
  alt: 'News card: A Power Automate approval flow can send every new SharePoint list
    item to a manager and write Approve or Reject back to the list.'
permalink: "/en/posts/power-automate-approval-flow-for-a-sharepoint-list-build-test-and-fix-a1c8fd1d/"
translation_url: "/de/posts/power-automate-approval-flow-for-a-sharepoint-list-build-test-and-fix-a1c8fd1d/"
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
- question: How do I assign a Power Automate approver from a SharePoint Person column?
  answer: Select the gear icon next to Assigned to, choose Use dynamic content, then
    pick the Person column's email token such as Manager Email.
- question: Why does Power Automate wrap my Update item action in a For each loop?
  answer: Responses Comments comes from the Responses array, so Power Automate adds
    a For each loop; with one approver it runs once and the item is updated once.
- question: How long does a Power Automate approval wait for a response before it
    times out?
  answer: A cloud flow run can last 30 days including pending approvals; after that,
    the waiting approval step times out, so plan timeout handling for slow requests.
animation:
  video: /assets/img/animations/a1c8fd1d4f2d49a6aa6c19c4-en.mp4
  poster: /assets/img/animations/a1c8fd1d4f2d49a6aa6c19c4-en.poster.webp
  width: 800
  height: 450
  alt: "A new SharePoint list item triggers a Power Automate approval, the outcome is checked, the item is updated as Approved or Rejected with comments, and the requester gets an email."
---

## TL;DR

A Power Automate flow with the When an item is created trigger sends each new SharePoint list item via Start and wait for an approval (First to respond) to the Manager column, a Condition on the Outcome writes Approved or Rejected plus comments back, and the requester gets an email. In the author&\#39;s test, the request appeared under Approvals in about 46 seconds.

## Why it matters

- Makers: Copy the four-part pattern of trigger, Start and wait for an approval, Condition on Outcome, and Update item in each branch; type Approve with a capital A or every request lands in the No branch.
- Admins/IT: The approvals connector is standard, so any license that runs standard connectors is enough, approvals sit in Dataverse, and a pending approval can wait up to 30 days before the run times out.
- Leadership/Business: Approvers can answer from Outlook email, Teams or the approvals center, so the same flow works wherever managers already work.
