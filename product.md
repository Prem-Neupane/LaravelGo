# RBAC Application Product Plan

## Product goal

Build a secure role-based access control application with Laravel for Go, MySQL, Inertia v3, React 19, TypeScript, Tailwind 4, Docker, GitHub Actions, Docker Hub, and AWS ECR.

## MVP capabilities

- User registration, login, logout, password protection, and session management.
- User administration with activation state and profile details.
- Role CRUD with stable names, labels, descriptions, and active state.
- Permission CRUD with resource/action identifiers such as `users.read` and `roles.manage`.
- Many-to-many role-permission assignments.
- Many-to-many user-role assignments.
- Explicit authorization for every protected handler and UI action.
- Admin dashboard showing users, roles, permissions, and authorization failures.
- Audit trail for authentication, role changes, permission changes, and user assignments.

## Authorization model

- A user may have many roles; a role may have many permissions.
- Effective permissions are the union of permissions granted by active roles.
- Deny by default; no implicit access from authentication alone.
- Permission checks happen server-side first; TypeScript checks only improve UX.
- Keep permission keys stable and machine-readable; labels are presentation data.
- Prevent self-lockout and protect the last active administrator from destructive changes.

## Boundaries

- Go owns authentication, sessions, authorization, validation, persistence, audit events, and API/Inertia props.
- React owns rendering, navigation, forms, loading states, and hiding actions the current user cannot use.
- Shared frontend types live under `resources/js/types/`; backend props must be explicit and least-privilege.
- Repository interfaces belong near the consuming application service; concrete MySQL implementations belong under `repositories/`.
- Handlers stay thin; services coordinate use cases; repositories isolate persistence; policies/abilities enforce access.

## Delivery phases

1. Replace PostgreSQL driver/config with MySQL and add Docker Compose development services.
2. Add RBAC migrations, models, factories, seeders, and repository contracts/implementations.
3. Add authentication hardening, policies, authorization service, and audit events.
4. Add user, role, permission, and assignment handlers plus feature tests.
5. Add Inertia pages, forms, shared props, typed permission helpers, and navigation guards.
6. Add production Docker image and GitHub Actions validation, image scanning, Docker Hub push, and AWS ECR push.

## Acceptance rules

- Unauthorized backend requests are covered by tests and cannot be bypassed through UI changes.
- Every migration is forward-only and registered in `database/migrations/migrations.go`.
- Every repository operation has service-level behavior tests using the real MySQL test database.
- `gofmt`, `go vet`, Go tests, frontend check, TypeScript check, frontend build, and Docker build pass before release.
