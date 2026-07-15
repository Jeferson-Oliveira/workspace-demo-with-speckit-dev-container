# Research: Ajuste de Layout e Cores

## Decision

Use a subtle gradient background for the main page, combined with a more vivid palette for cards and controls, while keeping the existing React component structure and local JSON data source.

## Rationale

- A subtle gradient provides a vivid, modern visual refresh without introducing heavy visual noise.
- It improves perceived quality while preserving readability and component hierarchy.
- The feature is implementation-light: only CSS updates are required, which aligns with the project's simplicity and no-new-dependency principles.
- Keeping the existing layout structure avoids regression risk and focuses the effort solely on appearance.

## Alternatives considered

- Solid vivid background: offers strong visual impact, but can feel too harsh and risks reducing text readability.
- Patterned or illustrative background: adds complexity and may conflict with the current simple product-card layout.
- Theme/UI library: rejected to preserve the current lightweight stack and avoid new dependencies.

## Outcome

- Chosen approach: subtle gradient background + vivid accent colors and improved spacing.
- Impact: visual refresh with minimal technical risk and no changes to app behavior or data handling.
- Final result: styles were applied successfully to `loja-app/src/App.css` and manually validated against the feature acceptance criteria.
