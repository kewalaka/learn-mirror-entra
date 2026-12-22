---
title: Microsoft Entra Domain Services documentation - Microsoft Entra ID | Microsoft Learn
description: Learn how to use Microsoft Entra Domain Services to provide Kerberos or NTLM authentication to applications or join Azure VMs to a managed domain.
canonicalUrl: https://learn.microsoft.com/en-us/entra/identity/domain-services/
platformId: 4d4bef3e-a3cb-4f71-8e5c-7267f9468993
locale: en-us
uhfHeaderId: MSDocsHeader-Entra
page_type: landing
summary: Learn how to use Microsoft Entra Domain Services to provide Kerberos or NTLM authentication to applications or join Azure VMs to a managed domain.
schema: Landing
author: BenMannMicrosoft2
ms.author: benmann
breadcrumb_path: /entra/breadcrumb/toc.json
feedback_system: Standard
feedback_product_url: https://feedback.azure.com/d365community/forum/79b1327d-d925-ec11-b6e6-000d3a4f06a4
ms.service: entra-id
ms.subservice: domain-services
manager: benmann
ms.topic: landing-page
ms.collection: collection
ms.date: 2023-09-23T00:00:00Z
document_id: 0666b0fc-8a3a-b59e-2789-1c096115bb18
document_version_independent_id: 13e8c2d1-71ae-eb34-1f70-dfaa3830946b
original_content_git_url: https://github.com/MicrosoftDocs/entra-docs-pr/blob/live/docs/identity/domain-services/index.yml
site_name: Docs
depot_name: MSDN.entra-docs
toc_rel: toc.json
feedback_help_link_type: ''
feedback_help_link_url: ''
asset_id: identity/domain-services/index
moniker_range_name: ''
source_path: docs/identity/domain-services/index.yml
github_feedback_content_git_url: https://github.com/MicrosoftDocs/entra-docs/blob/main/docs/identity/domain-services/index.yml
---

# Microsoft Entra Domain Services documentation

Learn how to use Microsoft Entra Domain Services to provide Kerberos or NTLM authentication to applications or join Azure VMs to a managed domain.

## About Microsoft Entra Domain Services

### Overview

- [What is Microsoft Entra Domain Services?](overview.md)
- [Compare identity solutions](compare-identity-solutions.md)

### Concept

- [How does synchronization work?](synchronization.md)
- [FAQs](faqs.md)

## Get started

### Deploy

- [Create a managed domain](tutorial-create-instance.md)

### Tutorial

- [Domain-join a Windows Server VM](join-windows-vm.md)
- [Install management tools](tutorial-create-management-vm.md)

## Configure

### Tutorial

- [Configure secure LDAP](tutorial-configure-ldaps.md)

### How-To Guide

- [Enable password hash synchronization](tutorial-configure-password-hash-sync.md)
- [Create an organizational unit (OU)](create-ou.md)
- [Configure Kerberos Constrained Delegation](deploy-kcd.md)
- [Secure managed domain](secure-your-domain.md)

## Manage

### How-To Guide

- [Administer group policy](manage-group-policy.md)
- [Manage DNS](manage-dns.md)
- [Check health status](check-health.md)
- [Configure email notifications](notifications.md)
- [Enable security audits](security-audit-events.md)
- [Restore group policy from backup](group-policy.md)

## Domain-join VMs

### Tutorial

- [Windows Server](join-windows-vm.md)

### How-To Guide

- [Ubuntu Server](join-ubuntu-linux-vm.md)
- [Red Hat Enterprise Linux](join-rhel-linux-vm.md)
- [SUSE Linux Enterprise](join-suse-linux-vm.md)

## Troubleshoot

### How-To Guide

- [Common issues](troubleshoot.md)
- [Common alert messages](troubleshoot-alerts.md)
- [Network security group issues](alert-nsg.md)
- [Secure LDAP issues](alert-ldaps.md)