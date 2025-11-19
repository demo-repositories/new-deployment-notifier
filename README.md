# New Version Notifier for Sanity Studio

A custom Layout component that automatically detects when a new version of the Sanity Studio has been deployed and prompts users to reload.

## How it works

The component checks every 30 seconds for changes to the Studio bundle file (`sanity-###.js`). When a new deployment is detected (indicated by a different hash in the bundle filename), it displays a non-dismissible dialog prompting the user to reload the page.

- **Production only**: Version checking is disabled in development mode
- **Automatic detection**: Compares the bundle hash from the current page in-browser with the latest version by checking the latest deployed HTML
- **User-friendly, but forceful**: Shows a clear dialog with a reload button when updates are available. This cannot be dismissed and will show as soon as a new deployment is detected, which could be deemed to interrupt work and therefore be too aggressive! Adjustments to this might be appropriate depending on requirements.

## Usage

The `Layout` component is already configured in `sanity.config.ts`. It will automatically start checking for new versions when the Studio is running in production mode.
