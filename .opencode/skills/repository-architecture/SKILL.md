---
name: repository-architecture
description: Use when adding repositories, application services, domain actions, persistence boundaries, or refactoring handlers in this Laravel for Go RBAC application.
---

- Keep handlers thin: bind input, authorize, call service, return Inertia/JSON response.
- Put use-case rules and transaction orchestration in services or focused actions.
- Define small repository interfaces near consuming services; avoid generic CRUD abstractions.
- Keep concrete MySQL persistence in repository implementations and keep repositories unaware of HTTP/Inertia.
- Pass `context.Context` first to I/O methods and pass request context from handlers.
- Return explicit domain errors; do not swallow database errors or authorize inside repositories.
- Use model structs for persistence and relationships; keep secrets excluded from JSON.
- Add tests at service and HTTP boundaries using the real test database.
