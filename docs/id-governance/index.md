---
title: Microsoft Entra ID Governance documentation - Microsoft Entra ID Governance | Microsoft Learn
description: Learn how to protect, monitor, and audit access to critical assets.
canonicalUrl: https://learn.microsoft.com/en-us/entra/id-governance/
platformId: fb953bb8-d9f2-0d54-78cd-9b13c5f48ab8
locale: en-us
uhfHeaderId: MSDocsHeader-Entra
page_type: landing
summary: Microsoft Entra ID Governance helps you to protect, monitor, and audit access to critical assets.
schema: Landing
author: AlexFilipin
ms.author: alfilipi
breadcrumb_path: /entra/breadcrumb/toc.json
feedback_system: Standard
feedback_product_url: https://feedback.azure.com/d365community/forum/79b1327d-d925-ec11-b6e6-000d3a4f06a4
ms.service: entra-id-governance
manager: alfilipi
ms.date: 2024-11-25T00:00:00Z
ms.subservice: entitlement-management
ms.topic: landing-page
services: active-directory
document_id: 7a1378ee-7be4-71c7-10c8-3b2a68a203c2
document_version_independent_id: e04fae48-1cdc-c492-a847-7fa661a52afd
original_content_git_url: https://github.com/MicrosoftDocs/entra-docs-pr/blob/live/docs/id-governance/index.yml
site_name: Docs
depot_name: MSDN.entra-docs
toc_rel: toc.json
feedback_help_link_type: ''
feedback_help_link_url: ''
asset_id: id-governance/index
moniker_range_name: ''
source_path: docs/id-governance/index.yml
github_feedback_content_git_url: https://github.com/MicrosoftDocs/entra-docs/blob/main/docs/id-governance/index.yml
---

# Microsoft Entra ID Governance documentation

Microsoft Entra ID Governance helps you to protect, monitor, and audit access to critical assets.

## About ID Governance

### Overview

- [What is ID Governance?](identity-governance-overview.md)
- [What is the My Access portal?](my-access-portal-overview.md)

### video

- [Microsoft Entra ID Governance Overview](https://youtu.be/NxSu3JEsxmY?si=fuY8nV4Fg5DbMArd)

### Reference

- [Microsoft Entra ID Governance licensing fundamentals](licensing-fundamentals.md)
- [Identity Governance dashboard](governance-dashboard.md)
- [Identity Governance service limits](governance-service-limits.md)

## Scenarios

### Overview

- [What are identity governance use cases?](scenarios/identity-governance-use-cases.md)
- [Govern the employee and guest lifecycle](scenarios/govern-the-employee-lifecycle.md)
- [Planning new governance scenarios for business partners and external users](scenarios/govern-guest-lifecycle-new-project.md)
- [Govern access for applications in your environment](identity-governance-applications-prepare.md)
- [Govern agent identities and their access](agent-id-governance-overview.md)

## Govern the lifecycle of access to groups, apps, and sites

### Overview

- [What is entitlement management?](entitlement-management-overview.md)

### Tutorial

- [Manage access to resources - Microsoft Entra](entitlement-management-access-package-first.md)
- [Manage access to resources - Microsoft Graph](https://learn.microsoft.com/en-us/graph/tutorial-access-package-api?toc=/azure/active-directory/governance/toc.json&bc=/azure/active-directory/governance/breadcrumb/toc.json)

### Concept

- [Delegation and roles](entitlement-management-delegate.md)

## Recertify app access, group and role memberships

### Overview

- [What are access reviews?](access-reviews-overview.md)

### How-To Guide

- [Create an access review to ensure users do not retain excessive access](create-access-review.md)
- [Review access to group or apps](perform-access-review.md)

## Govern the lifecycle of users as they join, move within, and leave the organization

### Overview

- [What are Lifecycle Workflows?](what-are-lifecycle-workflows.md)

### Tutorial

- [On-boarding users to your organization using Lifecycle workflows with the Microsoft Entra admin center](tutorial-onboard-custom-workflow-portal.md)
- [On-boarding users to your organization using Lifecycle workflows with Microsoft Graph](https://learn.microsoft.com/en-us/graph/tutorial-lifecycle-workflows-onboard-custom-workflow)

### Concept

- [Understanding Lifecycle Workflows](understanding-lifecycle-workflows.md)
- [Lifecycle Workflows built-in tasks](lifecycle-workflow-tasks.md)
- [Custom task extensions](lifecycle-workflow-extensibility.md)

### How-To Guide

- [Trigger Logic Apps based on custom task extensions](trigger-custom-task.md)

## Govern tenants across your organization (preview)

### Overview

- [What is Microsoft Entra Tenant Governance?](tenant-governance/overview.md)

### Concept

- [Related tenants](tenant-governance/related-tenants.md)
- [Governance relationships](tenant-governance/governance-relationships.md)
- [Configuration management](tenant-governance/configuration-management.md)

### How-To Guide

- [Deploy Tenant Governance](tenant-governance/deployment-guide.md)

## Make users eligible for privileged roles

### Overview

- [What is Privileged Identity Management?](privileged-identity-management/pim-configure.md)

## Ensure users see disclaimers

### How-To Guide

- [Require users to agree to a terms of use when using an app](../identity/conditional-access/terms-of-use.md)