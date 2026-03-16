import { FormDisplayMode } from "@microsoft/sp-core-library";
import { BaseFormCustomizer } from "@microsoft/sp-listview-extensibility";

export interface ISpFormCustomizerFormCustomizerProperties {
  appURL: string;
}

const LOADER_ID = "custom-redirect-loader";
const STYLE_ID = "custom-redirect-style";

export default class SpFormCustomizerFormCustomizer extends BaseFormCustomizer<ISpFormCustomizerFormCustomizerProperties> {
  public onInit(): Promise<void> {
    const appUrl = this.properties.appURL;
    const mode = this.getFormModeString();

    // --- 1. Setup Loader UI ---
    const loader = document.createElement("div");
    loader.id = LOADER_ID;
    document.body.appendChild(loader);

    const style = document.createElement("style");
    style.id = STYLE_ID;
    style.innerHTML = `
        #${LOADER_ID} {
            position: fixed; top: 0; left: 0;
            width: 100%; height: 100%;
            background: rgba(255, 255, 255, 0.8);
            display: flex;
            flex-direction: column; /* Allows vertical stacking */
            align-items: center;
            justify-content: center;
            z-index: 9999;
        }
        .spinner {
            border: 8px solid #f3f3f3;
            border-top: 8px solid #0078d4;
            border-radius: 50%;
            width: 60px; height: 60px;
            animation: spin 1s linear infinite;
        }
        @keyframes spin {
            0% { transform: rotate(0deg); }
            100% { transform: rotate(360deg); }
        }
    `;
    document.head.appendChild(style);

    // --- 2. Handle Configuration Error ---
    if (!appUrl) {
      loader.innerHTML = `
            <div style="text-align: center; color: red;">
                <h2 style="margin: 0; padding: 10px;">Configuration Error</h2>
                <p>Custom Form URL is missing from component properties.</p>
            </div>
        `;
      return Promise.resolve();
    }

    // Set loader content
    loader.innerHTML = `
        <div class="spinner"></div>
        <div style="margin-top: 15px; font-size: 16px; color: #333; font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;">
            Opening ${mode.charAt(0).toUpperCase() + mode.slice(1)} Form...
        </div>
    `;

    // --- 3. Build and Execute Redirect ---
    let redirectUrl = `${appUrl}?mode=${mode}&hidenavbar=true`;
    if (this.context.itemId) {
      // Corrected URL to avoid duplicate &hidenavbar=true
      redirectUrl += `&itemID=${this.context.itemId}`;
    }

    // Delay redirect slightly to show loader
    setTimeout(() => {
      window.location.href = redirectUrl;
    }, 500); // 500ms delay for smooth transition

    return Promise.resolve();
  }

  private getFormModeString(): string {
    return this.displayMode === FormDisplayMode.New
      ? "new"
      : this.displayMode === FormDisplayMode.Edit
      ? "edit"
      : "view";
  }

  public render(): void {
    // No rendering needed as we redirect immediately
  }

  public onDispose(): void {
    // CRITICAL: Cleanup injected DOM elements to prevent memory leaks and conflicts
    const loader = document.getElementById(LOADER_ID);
    if (loader) {
      loader.remove();
    }
    const style = document.getElementById(STYLE_ID);
    if (style) {
      style.remove();
    }
    super.onDispose();
  }
}
