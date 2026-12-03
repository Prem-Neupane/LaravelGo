# Application Architecture

## Runtime flow

`main.go` starts Laravel through `bootstrap.Options()`. `bootstrap/app.go` wires routes, middleware, database driver, migrations, seeders, commands, jobs, listeners, and application services. Web routes render Inertia pages; API routes return JSON.

## Planned boundaries

- `handlers/<resource>/`: HTTP input, authorization entrypoint, service call, response.
- `services/`: application use cases and transaction orchestration.
- `repositories/`: persistence contracts and MySQL implementations; no HTTP or Inertia concerns.
- `models/`: persistence structs, relationships, model-specific abilities, and safe JSON tags.
- `policies/` or model-local abilities: explicit authorization rules when a policy cannot remain beside its model.
- `events/`, `listeners/`, and `jobs/`: audit, notifications, and slow or retryable side effects.
- `resources/js/pages/`: page components matching Inertia render names.
- `resources/js/components/`, `layouts/`, and `types/`: reusable frontend UI, layouts, and server-prop contracts.

## Repository pattern

Use concrete repository implementations behind small interfaces only where services need persistence substitution or a stable domain boundary. Keep interfaces focused on use cases, pass `context.Context` first, return domain models or explicit errors, and avoid generic CRUD repositories. Services own business rules and transaction boundaries; repositories do not authorize requests.

## TypeScript integration

Expose only typed, least-privilege Inertia props. Define shared DTOs and `CurrentUser` permission shapes in `resources/js/types/`. Keep permission keys as string unions or generated types once the domain stabilizes. UI permission helpers are advisory; every mutating route must authorize again in Go.

## Non-negotiable rules

- Read installed Laravel for Go documentation before using framework APIs.
- Use MySQL-compatible migrations and test behavior against MySQL.
- Never expose password, remember token, or secret fields in JSON/Inertia props.
- Add new migrations to the ordered migration list; do not rewrite applied migrations.
- Add minimal comments only for non-obvious invariants or integration constraints.
