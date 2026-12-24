---
layout: page
title: FAQ
icon: fas fa-circle-question
order: 2
permalink: /faq/
description: "FAQ about Power Platform Daily: what the site is, how we curate, and basics on Copilot Studio, Power Apps, Power Automate, Power BI and Fabric."
# Single source for the visible FAQ below and for the FAQPage JSON-LD (_includes/page-faq-jsonld.html).
# Answers are Markdown, one paragraph each. Use plain site paths for links (baseurl is empty), no Liquid.
faq_sections:
  - title: About this site
    items:
      - question: What is Power Platform Daily?
        answer: >-
          A curated collection of Power Platform product news and practical guidance from different blogs, brought into one place. Each entry is a short summary with a clear takeaway and a direct link to the original article. See the [About page](/about/) for the full editorial approach.
      - question: Do you republish full articles?
        answer: >-
          No. We write an independent short summary and takeaway, and link directly to the original. We never reproduce or translate a full article.
      - question: How do you choose what to feature?
        answer: >-
          Every candidate goes through an automated relevance check before it is summarized: it has to be substantially about Microsoft Copilot Studio, Power Apps, Power Automate, Power BI or Microsoft Fabric: new features, product updates, releases, roadmap, integrations, connectors or practical how-to guidance, with enough original content to summarize responsibly. Generic AI news, marketing, and Power Platform governance/security/compliance/DLP/ALM/CoE content do not pass; that's the scope of our sister site, [Power Platform Governance](https://powerplatformgovernance.com/).
      - question: Is this affiliated with Microsoft?
        answer: >-
          No. This is an independent project edited by [Marcel Lehmann](https://www.linkedin.com/in/marcelehmann/), a Microsoft MVP and founder of [KMUpower](https://kmupower.com/). It is not an official Microsoft publication.
      - question: How do I suggest a blog or article?
        answer: >-
          Use the [submission page](/submit/). A link is enough; your name and LinkedIn profile are optional. Every suggestion is reviewed before publication.
      - question: "Why isn't a specific blog listed yet?"
        answer: >-
          Either it hasn't been suggested yet, or it didn't pass the relevance check for this site's scope. Suggest it through the [submission page](/submit/) and it will be reviewed.
      - question: Who is behind this site?
        answer: >-
          **Marcel Lehmann**, founder of [KMUpower](https://kmupower.com/), a Swiss Power Platform consultancy and training business. He also edits [PowerPlatformTip](https://www.powerplatformtip.com) and [Power Platform Governance](https://powerplatformgovernance.com); that connection is disclosed when featuring either of them here.
  - title: Power Platform Daily basics
    items:
      - question: "What's the difference between Power Platform Daily and Power Platform Governance?"
        answer: >-
          Different scope, same curation approach. Daily covers product news and how-to guidance for Copilot Studio, Power Apps, Power Automate, Power BI and Fabric: new features, releases, integrations. [Governance](https://powerplatformgovernance.com/) covers the administrative side: security, compliance, DLP, ALM, Center of Excellence. The two sites are kept deliberately separate; an article only ever appears on one of them.
      - question: Do I need Premium licensing for the features covered here?
        answer: >-
          It depends on the feature. Many Power Apps and Power Automate capabilities are available on a standard license; others (certain premium connectors, Dataverse, some Copilot Studio and Fabric capacities) require a premium or per-capacity license. We note it in the summary when a feature is premium-only; when in doubt, check the current Microsoft licensing documentation, since terms change over time.
      - question: "What's the difference between Copilot Studio and Microsoft 365 Copilot?"
        answer: >-
          Microsoft 365 Copilot is the built-in AI assistant across Word, Excel, Teams and the other Microsoft 365 apps. Copilot Studio is the tool for building and customizing your own conversational agents (with your own data sources, topics and actions) that can run standalone or be published into Microsoft 365 Copilot and other channels.
      - question: What is a harness in Copilot Studio, and when do I choose the standard harness?
        answer: >-
          A harness is the runtime between the model and your agent: it decides when to call the model, which context to send and which tools to run. Copilot Studio offers the standard harness for rule-based agents, topics and agent flows, the Microsoft Copilot harness for long-running, reasoning-heavy work with files, skills and memory, and the Customer Conversation harness for customer-facing voice and chat. Choose the standard harness when the process is well defined and predictable answers matter more than autonomous planning; solutions on the Microsoft Copilot harness use usage-based billing, while standard harness agents keep the existing Copilot Studio licensing. Older pages and URLs call the Microsoft Copilot harness the GitHub Copilot harness; our summary [Copilot Studio harnesses: when to use standard, GitHub or chat](/en/posts/copilot-studio-harnesses-when-to-use-standard-github-or-chat-7a6e66ad/) compares them.
      - question: How do I build a workflow in Copilot Studio?
        answer: >-
          Describe the automation in natural language or build it in the drag-and-drop designer: that creates a workflow, which runs on the Microsoft Copilot harness and can let individual steps call an agent. Copilot Studio also has a second format. Agent flows run on the standard harness: on the Workflows page select More create options > Agent flows, and a flow with the trigger When an agent calls the flow can be added to an agent as a tool. Our summary [Build deterministic agent flows in Microsoft Copilot Studio](/en/posts/build-deterministic-agent-flows-in-microsoft-copilot-studio-ca1f4579/) shows an example.
      - question: How can different teams reuse and adapt existing agents in Copilot Studio?
        answer: >-
          Teams reuse an existing agent by adding it to their own agent as a connected agent: it keeps its own settings, publishing and lifecycle, and several primary agents can use it. Child agents are the lighter option when one team owns the whole solution and nothing has to be published or reused separately. Delegation to a connected agent goes one level deep, and every extra agent adds latency and testing effort. More in our summary [Build multi-agent workflows in Copilot Studio](/en/posts/build-multi-agent-workflows-in-copilot-studio-050e6c6e/).
      - question: What is Microsoft Dataverse, and when does a company need it?
        answer: >-
          Microsoft Dataverse is the managed data platform behind Power Platform and Dynamics 365: data lives in tables of rows and columns, protected by role-based security, with business rules, calculated columns and workflows attached to the data. It is the right choice when several apps and flows share the same business data, when access has to be controlled per role, or when it runs Dynamics 365, whose data already lives in Dataverse. How to plan the tables is covered in our summary [Plan Dataverse tables, relationships and automation](/en/posts/plan-dataverse-tables-relationships-and-automation-4939ab04/).
      - question: How do custom connectors use a managed identity instead of a client secret?
        answer: >-
          Custom connectors with Microsoft Entra ID (OAuth 2.0) authentication can use a managed identity, so there is no client secret to rotate; the Entra app has to be single-tenant and the tenant ID a real GUID, not common. After saving the connector, copy the issuer and subject from its security tab and add them on the Entra app under Certificates & secrets > Federated credentials. Importing the connector into another environment creates a new managed identity, which needs its own federated credential. See also our summary [Use managed identity in Power Platform custom connectors](/en/posts/use-managed-identity-in-power-platform-custom-connectors-e1fa83f0/).
      - question: Is there a Power Platform 2026 release wave 2?
        answer: >-
          Microsoft said there won't be a September 2026 Release Wave 2 announcement: it is moving from twice-yearly release wave plans to a continuous public roadmap at aka.ms/AIatWorkroadmap and delivers service updates for Dynamics 365 and Power Platform on a rolling schedule. This changes how Microsoft communicates the roadmap, not the release schedule: the platform still receives two major updates a year, in April and October, which environments get automatically. Plan with the roadmap and your environments' early release settings; our summary [Microsoft replaces Power Platform release waves with continuous updates](/en/posts/microsoft-replaces-power-platform-release-waves-with-continuous-38a8a470/) explains the change.
---

<div class="page-faq" markdown="1">
{% for section in page.faq_sections %}
## {{ section.title }}
{% for item in section.items %}
### {{ item.question }}

{{ item.answer }}
{% endfor %}
{% endfor %}
</div>

## Still have a question?

Email [info@kmupower.com](mailto:info@kmupower.com) or use the [submission page]({{ '/submit/' | relative_url }}) if it's about a specific article or source.

{% include page-faq-jsonld.html %}
