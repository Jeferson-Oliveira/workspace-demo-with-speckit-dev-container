# Tasks: Ajuste de Layout e Cores

> Gerado a partir do plano de implementação e do contexto atual do app.
> Cada tarefa é pequena, ordenada e aponta o(s) arquivo(s) que afeta.
> [P] = pode ser feita em paralelo com outras marcadas [P].

## Phase 1 — Setup

- [x] T001 Review existing app structure in `loja-app/src/` and confirm `loja-app/src/App.css` is the main styling entrypoint
- [x] T002 Add root color tokens and a subtle gradient palette scaffold to `loja-app/src/App.css`
- [x] T003 Add reusable section styling comments and layout scaffolding in `loja-app/src/App.css`

## Phase 2 — Foundational

- [x] T004 Apply the subtle gradient page background across `body` and `.app` in `loja-app/src/App.css`
- [x] T005 Improve global spacing for `.app-main`, `.filters-container`, and `.item-list` in `loja-app/src/App.css`
- [x] T006 Update `.app-header` and filter control surfaces to use the refreshed accent palette in `loja-app/src/App.css`

## Phase 3 — User Story 1: Refresh visual screen layout (Priority: P1)

**Goal**: Make the main store screen feel more vivid and balanced with clearer sections and stronger background.

**Independent Test**: Load the app and verify the page shows a gradient background, improved spacing, and a refreshed header/filter/card layout.

- [x] T007 [US1] Refine product card layout, spacing, and hover surface in `loja-app/src/App.css`
- [x] T008 [US1] Align the search bar and category filter sections with the new layout hierarchy in `loja-app/src/App.css`
- [x] T009 [US1] Validate the refreshed screen visually in `loja-app/src/App.jsx` by testing the main app flow manually

## Phase 4 — User Story 2: Improve color contrast and readability (Priority: P2)

**Goal**: Strengthen text and control contrast so the screen is easier to read.

**Independent Test**: Inspect the app to confirm headings, labels, prices, and interactive controls are clearly legible against the updated background.

- [x] T010 [US2] Increase contrast for headings, item names, prices, and primary text in `loja-app/src/App.css`
- [x] T011 [US2] Update `search-input`, `category-select`, and focus states to maintain strong contrast in `loja-app/src/App.css`
- [x] T012 [US2] Validate readability of primary text and controls in `loja-app/src/App.jsx`

## Phase 5 — User Story 3: Maintain consistent visual styling across components (Priority: P3)

**Goal**: Ensure header, filters, cards, and controls share a coherent visual language.

**Independent Test**: Review the screen and confirm all major surfaces use consistent border radius, shadows, and color treatment.

- [x] T013 [US3] Ensure consistent border radius, shadows, and color use for cards, header, and inputs in `loja-app/src/App.css`
- [x] T014 [US3] Standardize spacing and surface treatment for `.item-card`, `.search-input`, and `.category-select` in `loja-app/src/App.css`
- [x] T015 [US3] Review the complete screen for any mismatched style surfaces and update `loja-app/src/App.css`

## Phase 6 — Polish & Cross-Cutting Concerns

- [x] T016 Update `.specify/specs/002-ajuste-layout-cores/quickstart.md` to reflect the final visual validation steps
- [x] T017 Perform a final manual review of the acceptance criteria in `.specify/specs/002-ajuste-layout-cores/spec.md` and adjust `loja-app/src/App.css` as needed
- [x] T018 [P] Commit final style changes and document the outcome in `.specify/specs/002-ajuste-layout-cores/research.md`
