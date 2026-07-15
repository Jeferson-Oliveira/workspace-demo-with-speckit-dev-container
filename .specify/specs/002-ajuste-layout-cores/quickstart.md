# Quickstart: Validate Layout and Color Refresh

## Prerequisites

- Node.js and npm installed
- Current repository checked out at `/workspaces/dev-container-workspace-demo`
- Working copy of `loja-app` available in the repo

## Setup

1. Open a terminal in the project root:
   ```bash
   cd /workspaces/dev-container-workspace-demo/loja-app
   ```
2. Install dependencies (if not already installed):
   ```bash
   npm install
   ```

## Run the app

1. Start the local development server:
   ```bash
   npm run dev -- --host
   ```
2. Open the app in a browser using the local URL shown in the terminal (typically `http://localhost:5173`).

## Validation steps

1. Confirm the main app background uses a subtle gradient across the page.
2. Confirm the header, filter controls, and item cards use a more vivid palette and consistent surface treatment.
3. Confirm spacing and grouping are more distinct between header, filters, and card grid.
4. Confirm text and buttons remain clearly readable against the updated background and focus states are visible.
5. Confirm product filtering and search behavior still work as before.

## Expected outcome

- The page appears visually refreshed and more engaging.
- The layout shows improved hierarchy without functional regressions.
- No new UI libraries or data sources are required.
