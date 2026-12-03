---
name: mysql-laravel-go
description: Use when changing database drivers, MySQL configuration, migrations, schema, factories, test databases, Docker database services, or queries in this Laravel for Go repository.
---

- Verify exact APIs in installed `go.laravel.com v0.1.1` documentation; do not infer from Laravel PHP.
- Replace PostgreSQL wiring deliberately in `bootstrap/app.go`; update `DATABASE_URL` and test infrastructure together.
- Use MySQL-compatible schema types, indexes, foreign keys, and identifier lengths.
- Migrations are forward-only and must be registered in `database/migrations/migrations.go`.
- On MySQL, keep DDL changes isolated because DDL can implicitly commit.
- Pass application context to schema, database, model, and query operations.
- Use real MySQL for feature tests and Docker Compose; do not hide SQL incompatibilities with mocks.
- Keep secrets out of committed env files, Dockerfiles, workflows, and logs.
