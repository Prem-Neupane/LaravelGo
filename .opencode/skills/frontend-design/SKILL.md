---
name: frontend-design
description: Use when designing or implementing LaravelGo React, Inertia, TypeScript, or Tailwind interfaces; enforce distinctive human-directed visual systems, accurate color tokens, responsive states, and visual QA instead of generic AI-generated layouts.
---

# Frontend Design

Design interfaces as a coherent product system, not a collection of generic cards. Before editing UI, inspect existing pages, routes, assets, CSS tokens, and the product domain.

## Required design brief

Define these before implementation:

- Audience and primary task
- Information hierarchy and page density
- Visual direction in one sentence
- Color roles with exact values: canvas, surface, border, text, muted, accent, success, warning, danger
- Typography roles: display, heading, body, label, numeric/data
- Spacing rhythm, radius scale, border and shadow treatment
- Responsive behavior at narrow, medium, and wide widths
- Empty, loading, validation, unauthorized, error, and success states

If a Figma frame, screenshot, brand palette, or existing design system exists, treat it as source of truth. Do not invent replacement colors or spacing when reference values are available.

## Anti-generic rules

- Avoid default dashboard formulas: oversized gradient hero, arbitrary purple/blue glow, equal card grids, excessive rounded containers, and decorative icons without meaning.
- Use one intentional visual idea tied to the product domain; vary composition according to content.
- Prefer hierarchy, whitespace, contrast, typography, and meaningful grouping over decoration.
- Do not add gradients, glassmorphism, animations, illustrations, or font packages unless the brief requires them.
- Use existing project dependencies and components; do not add a UI library without checking package.json and asking when choice affects the system.
- Keep content realistic and domain-specific. Do not use placeholder marketing copy in application screens.

## Color accuracy

- Centralize colors as CSS custom properties or Tailwind theme tokens.
- Use semantic roles rather than scattered hex values.
- Preserve exact reference colors and contrast relationships.
- Check text, controls, focus states, disabled states, and status colors in light and dark contexts when supported.
- Never claim color accuracy from code alone; compare rendered output against the reference.

## LaravelGo conventions

- Use Inertia `<Link>` and `<Form>` for internal navigation and forms.
- Type page props explicitly from Go payloads.
- Keep authorization server-side; hiding an action is only UX.
- Put reusable components in `resources/js/components/`, layouts in `resources/js/layouts/`, and shared types in `resources/js/types/`.
- Follow existing four-space TypeScript formatting, single quotes, and 120-column width.
- Do not add comments unless requested.

## Visual QA workflow

1. Inspect current implementation and reference.
2. Implement tokens and structure before polish.
3. Run `npm run check`, `npm run types:check`, and `npm run build`.
4. Use Playwright MCP or Playwright tests to inspect the page at desktop and narrow widths.
5. Compare screenshot against reference for geometry, colors, typography, states, and overflow.
6. Fix largest visual mismatch first; repeat until stable.

## Figma workflow

When Figma MCP is available:

1. Ask for or use a Figma link to the specific frame, not an entire file when possible.
2. Read components, variables, layout dimensions, typography, and color values.
3. Reuse existing project components where equivalent; map Figma variables to CSS/Tailwind semantic tokens.
4. Implement responsive behavior explicitly when the frame only shows one viewport.
5. Re-check the rendered page against the same Figma frame.

Figma MCP is design context and inspection support; committed source code remains the implementation source of truth.
