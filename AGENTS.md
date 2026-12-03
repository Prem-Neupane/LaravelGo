# Laravel for Go

## Stack and wiring

- Single Go module (`app`) using `go.laravel.com v0.1.1`; frontend is Inertia v3 + React 19 + TypeScript + Tailwind 4, built with Vite Plus.
- `main.go` runs `bootstrap.Options()`. Register routes, middleware, drivers, migrations, schema dumps, seeders, commands/schedule, listeners, jobs, and services in `bootstrap/app.go`.
- HTTP routes live in `routes/`; resource handlers belong under `handlers/`; models under `models/`; application service construction is `services.New` and request access is `services.From(ctx)`.
- Planned RBAC boundaries: handlers bind/authorize/respond, services own use cases and transactions, repositories isolate MySQL persistence, models hold persistence data and model-local abilities.
- Inertia pages live under `resources/js/pages/`; Vite inputs are `resources/css/app.css` and `resources/js/app.tsx`. TypeScript alias `@/*` maps to `resources/js/*`; shared DTOs belong under `resources/js/types/`.
- Project behavior and delivery plans are in `product.md`, `docs/architecture.md`, and `docs/docker-and-ci.md`; project MCP and skill configuration is in `opencode.json` and `.opencode/skills/`.

## Commands

- Install frontend dependencies with `npm install` (Node `^22.18.0 || ^24.11.0 || >=26.0.0`; keep `package-lock.json` in sync).
- Run full development stack: `npm run dev` (Air Go server, database queue worker, and Vite dev server concurrently).
- Run backend tests: `go test ./...`; focused test: `go test ./tests/feature -run TestTheWelcomePageRenders`.
- Tests use `tests.New(t)`, set in-memory/synchronous test services, and call `RefreshDatabase`; MySQL must be available through the test database configuration after driver migration.
- Go verification: `gofmt -w .`, `go vet ./...`, then `go test ./...`.
- Frontend verification: `npm run check`, `npm run types:check`, then `npm run build`; `npm run check:fix` applies Vite Plus fixes.
- Run Laravel CLI commands as `laravel <command>` when installed, otherwise `go run . <command>`; migrations use `laravel migrate` / `go run . migrate`.

## Framework constraints

- Use the installed `go.laravel.com` Markdown docs and existing sibling code before changing framework APIs; do not infer APIs from Laravel PHP or other Go frameworks.
- Keep handlers thin and resource-oriented (`Index`, `Show`, `Create`, `Store`, `Edit`, `Update`, `Destroy`); put reusable domain operations in focused actions/services and slow work in jobs.
- Pass request context (`r`) into model/query/service calls, use `date.Now(ctx)` for testable time, and authorize protected actions explicitly rather than relying on authentication alone.
- Add new migrations to the ordered list in `database/migrations/migrations.go`; do not rewrite applied migrations.
- Do not add comments unless requested; existing frontend formatter uses 4-space indentation, single quotes, 120-column width, and ignores Markdown, views, `public/`, `bootstrap/ssr/`, and `storage/`.
- Docker and CI must use MySQL service DNS, non-root runtime images, immutable image tags, Trivy scanning, Docker Hub credentials, and AWS OIDC for ECR; never commit secrets.

`CLAUDE.md` delegates to this file. Relevant detailed workflows are in `.agents/skills/` and `.opencode/skills/`, especially `writing-laravel-go-apps`, `database-and-models`, `validation-and-input`, `auth-and-authorization`, `queues-and-workflows`, `testing-laravel-go-apps`, `inertia-frontend`, `rbac-authorization`, `mysql-laravel-go`, `repository-architecture`, `typescript-contracts`, and `docker-github-ci`.
