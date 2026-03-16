# SharePoint Form Customizer — Power Apps Redirect

## Summary

An SPFx Form Customizer extension that intercepts SharePoint list forms (New, Edit, and View) and redirects users to a configured Power Apps form URL. A loading spinner is displayed during the redirect for a smooth user experience.

## Used SharePoint Framework Version

![version](https://img.shields.io/badge/version-1.21.1-green.svg)

## Applies to

- [SharePoint Framework](https://aka.ms/spfx)
- [Microsoft 365 tenant](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/set-up-your-developer-tenant)

## Prerequisites

- [Node.js](https://nodejs.org/) v18.x
- [PnP PowerShell](https://pnp.github.io/powershell/) module (for deployment script)
- An Azure AD App Registration with a certificate for authentication (ClientId, TenantId, Thumbprint)
- A Power Apps form URL to redirect users to
- Access to a SharePoint App Catalog (tenant-level or site collection-level)

## Configuration

The extension uses the following component property:

| Property | Type   | Description                                  |
| -------- | ------ | -------------------------------------------- |
| `appURL` | string | The Power Apps form URL to redirect users to |

When the form loads, users are redirected to:

```
{appURL}?mode={new|edit|view}&hidenavbar=true&itemID={itemId}
```

## Version history

| Version | Date           | Comments        |
| ------- | -------------- | --------------- |
| 1.0.0   | March 16, 2026 | Initial release |

## Disclaimer

**THIS CODE IS PROVIDED _AS IS_ WITHOUT WARRANTY OF ANY KIND, EITHER EXPRESS OR IMPLIED, INCLUDING ANY IMPLIED WARRANTIES OF FITNESS FOR A PARTICULAR PURPOSE, MERCHANTABILITY, OR NON-INFRINGEMENT.**

---

## Step 1 — Install Dependencies

```bash
npm install
```

## Step 2 — Local Testing (Debug Mode)

1. Trust the dev certificate (first time only):
   ```bash
   npx gulp trust-dev-cert
   ```

2. Start the local dev server:
   ```bash
   npx gulp serve
   ```
   This opens your browser to the SharePoint page configured in `config/serve.json` with the Form Customizer loaded from `https://localhost:4321`.

3. To test a specific form mode, use the `--config` flag:
   ```bash
   npx gulp serve --config=spFormCustomizer_NewForm
   npx gulp serve --config=spFormCustomizer_EditForm
   npx gulp serve --config=spFormCustomizer_ViewForm
   ```

4. Update `config/serve.json` with your own SharePoint site URL, list path, and Power Apps URL before testing.

## Step 3 — Build for Production

```bash
npx gulp bundle --ship
npx gulp package-solution --ship
```

This produces the package at `sharepoint/solution/form-customizer.sppkg`.

## Step 4 — Deploy to SharePoint App Catalog

1. Navigate to your **SharePoint Admin Center** > **More features** > **Apps** > **App Catalog**.
2. Upload `form-customizer.sppkg` to the **Apps for SharePoint** library.
3. In the deployment dialog, check **Make this solution available to all sites in the organization** if you want tenant-wide availability, then click **Deploy**.

> **Note:** If using a site collection app catalog instead, enable it first:
> ```powershell
> Connect-PnPOnline -Url <SiteUrl> -ClientId <ClientId> -Thumbprint <Thumbprint> -Tenant <Tenant>
> Add-PnPSiteCollectionAppCatalog -Site <SiteUrl>
> ```

## Step 5 — Associate the Form Customizer with a List

Run the provided PowerShell script to associate the Form Customizer with a specific list's content type:

1. Open `scripts/Set-FormCustomizer.ps1` and fill in the configuration values:

   | Variable       | Description                                     |
   | -------------- | ----------------------------------------------- |
   | `$ClientId`    | Azure AD App Registration Client ID             |
   | `$TenantId`    | Azure AD Tenant ID                               |
   | `$ThumbPrint`  | Certificate thumbprint for app authentication    |
   | `$Tenant`      | Tenant domain (e.g., `contoso.onmicrosoft.com`) |
   | `$SPSiteUrl`   | Target SharePoint site URL                       |

2. Update the list name, content type, and Power Apps URL in the script as needed.

3. Run the script:
   ```powershell
   .\scripts\Set-FormCustomizer.ps1
   ```

This runs the `Set-PnPContentType` command to associate the Form Customizer with the **New**, **Edit**, and **Display** forms for the specified content type, passing the `appURL` property.

### Example

```powershell
Set-PnPContentType `
  -List "Phone Interpreter Feedback" `
  -Identity "Item" `
  -NewFormClientSideComponentId "689ccf63-4cfb-490b-b812-dec3654f98ff" `
  -NewFormClientSideComponentProperties '{"appURL":"https://apps.powerapps.com/play/..."}' `
  -EditFormClientSideComponentId "689ccf63-4cfb-490b-b812-dec3654f98ff" `
  -EditFormClientSideComponentProperties '{"appURL":"https://apps.powerapps.com/play/..."}' `
  -DisplayFormClientSideComponentId "689ccf63-4cfb-490b-b812-dec3654f98ff" `
  -DisplayFormClientSideComponentProperties '{"appURL":"https://apps.powerapps.com/play/..."}'
```

## Step 6 — Verify

1. Navigate to the SharePoint list you associated the Form Customizer with.
2. Click **New item**, **Edit**, or **View** on any list item.
3. You should see a loading spinner followed by a redirect to the configured Power Apps form.
4. If the `appURL` property was not set, a **Configuration Error** message is displayed instead.

## Features

- Redirects SharePoint New, Edit, and View forms to a Power Apps URL
- Displays a loading spinner overlay during the redirect
- Passes form mode (`new`, `edit`, `view`) and item ID as query parameters
- Shows a clear error message if the `appURL` property is not configured
- Cleans up injected DOM elements on dispose to prevent memory leaks

## Project Structure

```
├── scripts/
│   └── Set-FormCustomizer.ps1              # PowerShell script to associate extension with a list
├── config/
│   ├── serve.json                          # Local debug configuration
│   └── package-solution.json               # Solution packaging configuration
└── src/
    └── extensions/
        └── spFormCustomizer/
            ├── SpFormCustomizerFormCustomizer.ts        # Main extension logic
            ├── SpFormCustomizerFormCustomizer.manifest.json
            ├── SpFormCustomizerFormCustomizer.module.scss
            ├── Loader.tsx                               # Fluent UI loading dialog component
            └── loc/
                ├── en-us.js
                └── myStrings.d.ts
```

## References

- [SharePoint Framework Form Customizer](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/extensions/get-started/building-form-customizer)
- [Getting started with SharePoint Framework](https://docs.microsoft.com/en-us/sharepoint/dev/spfx/set-up-your-developer-tenant)
- [PnP PowerShell — Set-PnPContentType](https://pnp.github.io/powershell/cmdlets/Set-PnPContentType.html)
- [Microsoft 365 Patterns and Practices](https://aka.ms/m365pnp)
