---
title: Microsoft Entra Agent ID documentation | Microsoft Learn
description: Build, secure, and manage agent identities with Microsoft Entra Agent ID. Integrate AI agents with enterprise workflows, apply Zero Trust principles, and govern agent access at scale.
canonicalUrl: https://learn.microsoft.com/en-us/entra/agent-id/
platformId: c829696b-3a47-5692-522d-1ddcfbc7d237
locale: en-us
uhfHeaderId: MSDocsHeader-Entra
page_type: hub
summary: Secure access for AI agents with enterprise-grade access management, protection, and governance. Integrate AI agents with enterprise workflows, apply Zero Trust principles, and govern agent access at scale using the identity and network access capabilities of Microsoft Entra.
schema: Hub
author: rogulati
ms.author: rogulati
breadcrumb_path: /entra/breadcrumb/toc.json
feedback_system: Standard
feedback_product_url: https://feedback.azure.com/d365community/forum/79b1327d-d925-ec11-b6e6-000d3a4f06a4
ms.service: entra-id
ms.subservice: agent-id
manager: rogulati
ms.topic: marketing-hub
ms.date: 2026-06-19T00:00:00Z
document_id: ec1e292a-cb28-ff9d-f3c8-089d37b0660e
document_version_independent_id: ec1e292a-cb28-ff9d-f3c8-089d37b0660e
original_content_git_url: https://github.com/MicrosoftDocs/entra-docs-pr/blob/live/docs/agent-id/index.yml
site_name: Docs
depot_name: MSDN.entra-docs
feedback_help_link_type: ''
feedback_help_link_url: ''
asset_id: agent-id/index
moniker_range_name: ''
source_path: docs/agent-id/index.yml
github_feedback_content_git_url: https://github.com/MicrosoftDocs/entra-docs/blob/main/docs/agent-id/index.yml
---

# Microsoft Entra Agent ID documentation

Secure access for AI agents with enterprise-grade access management, protection, and governance. Integrate AI agents with enterprise workflows, apply Zero Trust principles, and govern agent access at scale using the identity and network access capabilities of Microsoft Entra. 

![](https://learn.microsoft.com/en-us/media/hubs/shared/icon-overview.svg?branch=main)

Overview
[What is Microsoft Entra Agent ID?](what-is-microsoft-entra-agent-id.md)

![](https://learn.microsoft.com/en-us/media/hubs/shared/icon-architecture.svg?branch=main)

Architecture
[Plan your agent identity architecture](how-to-plan-agent-identity-architecture.md)

![](https://learn.microsoft.com/en-us/media/hubs/shared/icon-concept.svg?branch=main)

Concept
[Security for AI overview](security-for-ai-overview.md)

![](https://learn.microsoft.com/en-us/media/hubs/shared/icon-whats-new.svg?branch=main)

What's new
[What's new in Agent ID](whats-new-agent-id.md)

## Manage, govern, and protect

Microsoft Entra Agent ID helps you manage, govern, and protect AI agent identities across your organization.

### Manage agent identities

- [Create an agent blueprint](create-blueprint.md)
- [Create agent identities](create-delete-agent-identities.md)
- [Manage owners and sponsors](manage-owners-sponsors-agents.md)

### Govern agent lifecycles

- [ID Governance for agents](https://learn.microsoft.com/en-us/entra/id-governance/agent-id-governance-overview?toc=/entra/agent-id/toc.json&bc=/entra/agent-id/breadcrumb/toc.json)
- [Access packages for agents](agent-access-packages.md)
- [Maintain agent sponsors and lifecycle](https://learn.microsoft.com/en-us/entra/id-governance/agent-sponsor-tasks?toc=/entra/agent-id/toc.json&bc=/entra/agent-id/breadcrumb/toc.json)
- [Default agent inactivity policy](https://learn.microsoft.com/en-us/entra/id-governance/agent-default-inactivity-policy?toc=/entra/agent-id/toc.json&bc=/entra/agent-id/breadcrumb/toc.json)

### Protect agent access to resources

- [Conditional Access for agents](https://learn.microsoft.com/en-us/entra/identity/conditional-access/agent-id?toc=/entra/agent-id/toc.json&bc=/entra/agent-id/breadcrumb/toc.json)
- [ID Protection for agents](https://learn.microsoft.com/en-us/entra/id-protection/concept-risky-agents?toc=/entra/agent-id/toc.json&bc=/entra/agent-id/breadcrumb/toc.json)
- [Network controls for agents](https://learn.microsoft.com/en-us/entra/global-secure-access/concept-secure-web-ai-gateway-agents?toc=/entra/agent-id/toc.json&bc=/entra/agent-id/breadcrumb/toc.json)

### Key concepts

- [Agent identities](what-are-agent-identities.md)
- [Agent identity blueprints](agent-blueprint.md)
- [Agent's user account](agent-users.md)
- [Agent service principals](agent-service-principals.md)

### Authentication and authorization

- [Authorization in Agent ID](authorization-agent-id.md)
- [Inheritable permissions](concept-inheritable-permissions.md)
- [Authentication protocols for agents](agent-oauth-protocols.md)

### Planning and decision-making

- [Plan your agent identity architecture](how-to-plan-agent-identity-architecture.md)
- [Agent creation channels](agent-id-creation-channels.md)
- [Best practices for agent identities](best-practices-agent-id.md)

## Build on the Microsoft Entra agent identity platform

Integrate agent authentication and authorization with SDKs, OAuth flows, and developer tools.

[Microsoft Entra SDK for agents](microsoft-entra-sdk-for-agent-identities.md)
Integrate agent authentication with familiar SDKs and developer tools.

[AI-guided setup](agent-id-ai-guided-setup.md)
Use an AI coding agent to automate the full Agent ID onboarding workflow.

[OAuth protocols for agents](agent-oauth-protocols.md)
Understand how agents authenticate using OAuth 2.0 flows optimized for AI workloads.

[Choose an integration path](choose-agent-integration-path.md)
Choose how to integrate an agent with Agent ID based on its platform and hosting model.

[Call Microsoft Graph API](call-api-microsoft-graph.md)
Access Microsoft 365 data and services from your agents.

## Microsoft Agent 365

The enterprise control plane for managing and governing AI agents at scale. Built on the identity foundation of Microsoft Entra.

[Why Agent 365 for enterprise](https://learn.microsoft.com/en-us/microsoft-agent-365/leadership/why-agent-365-for-enterprise)
Discover how Microsoft Agent 365 helps enterprises manage and govern AI agents at scale.

[Microsoft Entra and Agent 365](https://learn.microsoft.com/en-us/microsoft-agent-365/leadership/entra-agent-365)
Learn how Microsoft Entra Agent ID provides the identity foundation for Agent 365.

[Secure AI agents with Agent 365](https://learn.microsoft.com/en-us/security/security-for-ai/agent-365-security?context=%2Fmicrosoft-agent-365%2Fcontext&view=o365-worldwide)
Understand how Agent 365 and Agent ID work together to secure AI agents.