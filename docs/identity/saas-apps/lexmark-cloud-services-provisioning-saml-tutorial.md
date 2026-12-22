---
title: Configure Lexmark Cloud Services (SAML) for automatic user provisioning with Microsoft Entra ID - Microsoft Entra ID | Microsoft Learn
description: Learn how to automatically provision and de-provision user accounts from Microsoft Entra ID to Lexmark Cloud Services (SAML).
canonicalUrl: https://learn.microsoft.com/en-us/entra/identity/saas-apps/lexmark-cloud-services-provisioning-saml-tutorial
platformId: e5f6eabe-8bf0-933d-6f99-305af8ff246d
locale: en-us
uhfHeaderId: MSDocsHeader-Entra
page_type: conceptual
author: ArvindHarinder1
ms.author: arvinh
breadcrumb_path: /entra/breadcrumb/toc.json
feedback_system: Standard
feedback_product_url: https://feedback.azure.com/d365community/forum/22920db1-ad25-ec11-b6e6-000d3a4f0789
ms.reviewer: jomondi
ms.service: entra-id
ms.subservice: saas-apps
manager: arvinh
ms.topic: how-to
ms.date: 2025-03-25T00:00:00Z
document_id: 620603ca-85c4-befc-30d0-e72b477f3f71
document_version_independent_id: 620603ca-85c4-befc-30d0-e72b477f3f71
original_content_git_url: https://github.com/MicrosoftDocs/entra-docs-pr/blob/live/docs/identity/saas-apps/lexmark-cloud-services-provisioning-saml-tutorial.md
site_name: Docs
depot_name: MSDN.entra-docs
schema: Conceptual
toc_rel: toc.json
feedback_help_link_type: ''
feedback_help_link_url: ''
asset_id: identity/saas-apps/lexmark-cloud-services-provisioning-saml-tutorial
moniker_range_name: ''
source_path: docs/identity/saas-apps/lexmark-cloud-services-provisioning-saml-tutorial.md
github_feedback_content_git_url: https://github.com/MicrosoftDocs/entra-docs/blob/main/docs/identity/saas-apps/lexmark-cloud-services-provisioning-saml-tutorial.md
---

# Configure Lexmark Cloud Services (SAML) for automatic user provisioning with Microsoft Entra ID - Microsoft Entra ID

This article describes the steps you need to perform in both Lexmark Cloud Services (SAML) and Microsoft Entra ID to configure automatic user provisioning. When configured, Microsoft Entra ID automatically provisions and de-provisions users to Lexmark Cloud Services (SAML) using the Microsoft Entra provisioning service. For important details on what this service does, how it works, and frequently asked questions, see [Automate user provisioning and deprovisioning to SaaS applications with Microsoft Entra ID](../app-provisioning/user-provisioning.md).

## Capabilities supported

- Create users in Lexmark Cloud Services (SAML)
- Disable users in Lexmark Cloud Services (SAML) when they don't require access anymore
- Keep user attributes synchronized between Microsoft Entra ID and Lexmark Cloud Services (SAML) [Single sign-on](../enterprise-apps/add-application-portal-setup-oidc-sso.md) to Lexmark Cloud Services (SAML) (recommended).

Note

Lexmark Cloud Services (SAML) application currently only supports user provisioning. Group provisioning isn't supported and is planned for a future release.

## Prerequisites

The scenario outlined in this article assumes that you already have the following prerequisites:

- [A Microsoft Entra tenant](../../identity-platform/quickstart-create-new-tenant.md).
- One of the following roles: [Application Administrator](../role-based-access-control/permissions-reference.md#application-administrator), [Cloud Application Administrator](../role-based-access-control/permissions-reference.md#cloud-application-administrator), or [Application Owner](../../fundamentals/users-default-permissions.md#owned-enterprise-applications).
- A SAML federated organization in Lexmark Cloud Services with Organization Administrator role.
- Review the [lexmark documentation](https://support.lexmark.com/en_us/manuals-guides/online/Lexmark-Cloud-Platform/overview-v54808648.html?toc=2.5.0) on user provisioning.

## Step 1: Plan your provisioning deployment

1. Learn about [how the provisioning service works](../app-provisioning/user-provisioning.md).
2. Determine who is in [scope for provisioning](../app-provisioning/define-conditional-rules-for-provisioning-user-accounts.md).
3. Determine what data to [map between Microsoft Entra ID and Adobe Identity Management (SAML)](../app-provisioning/customize-application-attributes.md).

## Step 2: Configure Lexmark Cloud Services (SAML) to support provisioning with Microsoft Entra ID

1. Log in to Lexmark Cloud Services.
2. From the Dashboard card or the navigation waffle menu, select **Account Management**.

    ![Screenshot shows Account Management.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/media/lexmark-cloud-services-provisioning-saml-tutorial/account-management.png)
3. If necessary, select your organization, and then select **Next**.

    ![Screenshot shows Organization Menu.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/media/lexmark-cloud-services-provisioning-saml-tutorial/organization.png)
4. Ensure your organization is configured for SSO with [Lexmark Cloud Services (SAML) application](lexmark-cloud-services-tutorial.md).
5. In the **Select Organization** pane, select **User provisioning**.

    ![Screenshot shows User Provisioning Menu.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/media/lexmark-cloud-services-provisioning-saml-tutorial/user-provisioning.png)
6. Select **Enable User Provisioning**.

    ![Screenshot shows Enable User Provisioning.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/media/lexmark-cloud-services-provisioning-saml-tutorial/enable-user-provisioning-saml.png)
7. Provisioning details will be automatically populated when enabled.

    ![Screenshot shows User Provisioning Details.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/media/lexmark-cloud-services-provisioning-saml-tutorial/provisioning-details.png)

## Step 3: Add Lexmark Cloud Services (SAML) from the Microsoft Entra application gallery

Add Lexmark Cloud Services (SAML) from the Microsoft Entra application gallery to start managing provisioning to Lexmark Cloud Services (SAML). If you have previously setup Lexmark Cloud Services (SAML) for SSO, you can use the same application. However, it is recommended that you create a separate app when testing out the integration initially. Learn more about adding an application from the gallery [here](../enterprise-apps/add-application-portal.md).

## Step 4: Configure automatic user provisioning to Lexmark Cloud Services (SAML)

This section guides you through the steps to configure the Microsoft Entra provisioning service to create, update, and disable users and/or groups in Lexmark Cloud Services (SAML) based on user and/or group assignments in Microsoft Entra ID

### To configure automatic user provisioning for Lexmark Cloud Services (SAML) in Microsoft Entra ID

1. Sign in to the [Microsoft Entra admin center](https://entra.microsoft.com) as at least an app owner or a [Cloud Application Administrator](../role-based-access-control/permissions-reference.md#cloud-application-administrator).
2. Browse to **Entra ID** &gt; **Enterprise apps**

    ![Screenshot shows the enterprise applications blade.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/common/enterprise-applications.png)
3. In the applications list, select **Lexmark Cloud Services (SAML)**.

    ![Screenshot shows the Lexmark Cloud Services (SAML) link in the Applications list.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/common/all-applications.png)
4. Select the **Provisioning** tab.

    ![Screenshot shows the provisioning tab.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/common/provisioning.png)
5. Set **+ New configuration**.

    ![Screenshot of Provisioning tab automatic.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/common/application-provisioning.png)
6. In the Tenant URL field, input your Lexmark Cloud Services (SAML) Tenant URL and Secret Token. Select **Test Connection** to ensure Microsoft Entra ID can connect to Lexmark Cloud Services (SAML). If the connection fails, ensure your Lexmark Cloud Services (SAML) account has Admin permissions and try again.

    ![Screenshot of Provisioning test connection.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/common/provisioning-test-connection.png)
7. Select **Create** to create your configuration.
8. Select **Properties** in the **Overview** page.
9. Select the pencil to edit the properties:

    1. Enable notification emails and provide an email to receive quarantine emails.
    2. Enable accidental deletions prevention.
    3. Select **Apply** to save the changes.

    ![Screenshot of Provisioning properties.](https://learn.microsoft.com/en-us/entra/identity/saas-apps/common/provisioning-properties.png)
10. Select **Attribute Mapping** in the left panel and select users.
11. Review the user attributes that are synchronized from Microsoft Entra ID to Lexmark Cloud Services (SAML) in the **Attribute-Mapping** section. The attributes selected as **Matching** properties are used to match the user accounts in Lexmark Cloud Services (SAML) for update operations. If you choose to change the [matching target attribute](../app-provisioning/customize-application-attributes.md), you need to ensure that the Lexmark Cloud Services (SAML) API supports filtering users based on that attribute. Select the **Save** button to commit any changes.

    | Attribute | Type | Supported for filtering | Required by Lexmark Cloud Services (SAML) |
    | --- | --- | --- | --- |
    | userName | String | ✓ | ✓ |
    | active | Boolean |  |  |
    | name.givenName | String |  |  |
    | name.familyName | String |  |  |
    | displayName | String |  |  |
    | preferredLanguage | String |  |  |
    | urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:costCenter | String |  |  |
    | urn:ietf:params:scim:schemas:extension:enterprise:2.0:User:department | String |  |  |
12. Select **groups**.
13. Review the group attributes that are synchronized from Microsoft Entra ID to Lexmark Cloud Services (SAML) in the **Attribute-Mapping** section. The attributes selected as **Matching** properties are used to match the groups in Lexmark Cloud Services (SAML) for update operations. Select the **Save** button to commit any changes.
14. To configure scoping filters, refer to the following instructions provided in the [Scoping filter article](../app-provisioning/define-conditional-rules-for-provisioning-user-accounts.md) article.
15. When you're ready to provision, select **Start Provisioning** from the **Overview** page.

## Step 5: Monitor your deployment

Once you configure provisioning, use the following resources to monitor your deployment:

1. Use the [provisioning logs](../monitoring-health/concept-provisioning-logs.md) to determine which users are provisioned successfully or unsuccessfully
2. Check the [progress bar](../app-provisioning/application-provisioning-when-will-provisioning-finish-specific-user.md) to see the status of the provisioning cycle and how close it's to completion
3. If the provisioning configuration seems to be in an unhealthy state, the application goes into quarantine. Learn more about quarantine states the [application provisioning quarantine status](../app-provisioning/application-provisioning-quarantine-status.md) article.