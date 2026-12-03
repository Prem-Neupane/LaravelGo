---
name: typescript-contracts
description: Use when adding Inertia props, React pages/forms, permission-aware navigation, shared DTOs, or backend-to-frontend contracts in this repository.
---

- Map `inertia.Render("Resource/Page", ...)` to `resources/js/pages/Resource/Page.tsx`.
- Define shared DTOs and current-user permission shapes under `resources/js/types/`.
- Type every page prop explicitly and expose only least-privilege data.
- Use Inertia `Link` and `Form` for internal navigation and submissions.
- UI permission helpers hide unavailable actions but never replace Go authorization.
- Run `npm run check`, `npm run types:check`, and `npm run build` after frontend changes.
- Follow Vite Plus formatting: four spaces, single quotes, 120-column width; do not add Tailwind v3 config.
