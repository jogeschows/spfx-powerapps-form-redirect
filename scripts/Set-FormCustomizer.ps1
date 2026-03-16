# ============================================================
# Set-FormCustomizer.ps1
# Associates the SPFx Form Customizer with a SharePoint list
# content type and configures the Power Apps redirect URL.
# ============================================================

# --- Configuration ---
$ClientId    = ""
$TenantId    = ""
$ThumbPrint  = ""
$Tenant      = "test.onmicrosoft.com"

$SPSiteUrl   = ""

# --- Connect to SharePoint ---
Connect-PnPOnline -Url $SPSiteUrl -ClientId $ClientId -Thumbprint $ThumbPrint -Tenant $Tenant

# --- (Optional) Enable/Disable Site Collection App Catalog ---
# Add-PnPSiteCollectionAppCatalog -Site $SPSiteUrl
# Remove-PnPSiteCollectionAppCatalog -Site $SPSiteUrl

# --- Form Customizer Component ID ---
$ComponentId = "689ccf63-4cfb-490b-b812-dec3654f98ff"

# --- Power Apps URL ---
$AppURL = "https://apps.test.powerapps.us/play/e/default-2e279aa3-dba7-43a1-a9c9-6df364726a59/a/336646ce-5f23-4a14-92c0-1db90d0dc9d0?tenantId=2e279aa3-dba7-43a1-a9c9-6df364726a59"

# --- Build the component properties JSON ---
$ComponentProperties = '{"appURL":"' + $AppURL + '"}'

# --- Associate Form Customizer with the list content type ---
Set-PnPContentType `
  -List "Phone Interpreter Feedback" `
  -Identity "Item" `
  -NewFormClientSideComponentId $ComponentId `
  -NewFormClientSideComponentProperties $ComponentProperties `
  -EditFormClientSideComponentId $ComponentId `
  -EditFormClientSideComponentProperties $ComponentProperties `
  -DisplayFormClientSideComponentId $ComponentId `
  -DisplayFormClientSideComponentProperties $ComponentProperties
