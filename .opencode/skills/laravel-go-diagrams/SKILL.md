---
name: laravel-go-diagrams
description: Use when designing or documenting LaravelGo architecture with Mermaid or Eraser DSL diagrams, including request flows, authentication, RBAC, database ERDs, Docker deployments, CI pipelines, and sequence diagrams.
---

# LaravelGo Diagrams

Create diagrams as code. Every diagram must have one clear purpose, named components, directional flow, and a short explanation of the decision it communicates.

## Required workflow

1. Identify diagram purpose and audience.
2. Select one type: flowchart, sequence, ERD, architecture, deployment, or CI.
3. Model current repository behavior from code and configuration; do not diagram planned behavior as implemented.
4. Write Mermaid and Eraser DSL versions from the same source model.
5. Keep node names and edge meaning equivalent in both versions.
6. Add the diagram to the relevant Markdown or Obsidian note.
7. Validate syntax and inspect layout before declaring completion.

## Output formats

### Mermaid

Use fenced blocks with an explicit language:

```mermaid
flowchart TD
    browser[Browser] --> server[LaravelGo Server]
```

Use Mermaid for Obsidian, GitHub, code review, and repository-local documentation.

### Eraser DSL

Use fenced blocks with `eraser` when the consuming tool supports it:

```eraser
Browser [icon: monitor]
LaravelGo [icon: server]
Browser > LaravelGo: HTTPS request
```

Use Eraser DSL for presentation-quality diagrams, collaborative editing, and Eraser import/export workflows. Eraser DSL syntax is diagram-type-specific; verify unfamiliar syntax against official Eraser documentation before use.

## Diagram types

- Flowchart: request lifecycle, authorization decisions, deployment steps.
- Sequence: login, logout, request/response, queue processing.
- ERD: users, roles, permissions, pivots, audit records.
- Architecture: browser, LaravelGo, MySQL, Redis, queue, external services.
- Deployment: Docker Compose, CI image build, registries, runtime services.
- CI workflow: checks, image build, vulnerability scan, registry push.

## Modeling rules

- One diagram answers one question.
- Prefer 5–12 nodes. Split larger systems into context and detail diagrams.
- Arrows describe an action or dependency, not decoration.
- Label security boundaries and trust boundaries.
- Distinguish host ports from container ports.
- Distinguish authentication from authorization.
- Show active-role filtering and deny-by-default in RBAC diagrams.
- Show MySQL foreign-key direction in ERDs.
- Never include passwords, tokens, private URLs, or secrets.
- Never claim a component exists unless code or configuration proves it.
- Keep Mermaid and Eraser node IDs stable so revisions remain diff-friendly.

## LaravelGo conventions

Use these names when applicable:

- `Browser`
- `Web Middleware`
- `Session Auth`
- `Route Handler`
- `Policy / Ability`
- `Service`
- `Repository`
- `Model`
- `MySQL`
- `Redis`
- `Queue Worker`
- `Inertia`
- `React Page`

Reference actual paths in nearby prose, for example `bootstrap/app.go`, `routes/web.go`, or `handlers/auth/sessions.go`.

## Obsidian guidance

- Use Mermaid fences for diagrams rendered directly in Obsidian.
- Keep Eraser DSL in a collapsible or source section when Obsidian cannot render it.
- Add a short "Why this shape" section below each diagram.
- Link diagrams to the relevant MOC and 2–6 related concept notes.
- Use globally unique Title Case note names and existing vault frontmatter conventions.

## Validation checklist

- Mermaid block has valid direction and closed syntax.
- Eraser DSL uses syntax supported by the selected Eraser diagram type.
- Both formats describe the same nodes and relationships.
- No secret-like values appear in source.
- Diagram reflects current code/configuration.
- Diagram remains readable at normal note width.
- Related note links resolve.

## Templates

Use templates in this directory for starting points:

- `templates/request-lifecycle.md`
- `templates/rbac-authorization.md`
- `templates/database-erd.md`
- `templates/docker-deployment.md`
- `templates/ci-pipeline.md`

Official Eraser documentation: https://docs.eraser.io/docs/diagram-as-code
