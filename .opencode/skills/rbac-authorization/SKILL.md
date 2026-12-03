---
name: rbac-authorization
description: Use when implementing roles, permissions, policies, abilities, user-role assignments, authorization middleware, or audit rules in this Laravel for Go RBAC application.
---

# RBAC Authorization

- Deny by default; authentication never grants authorization.
- Model effective access as active user roles joined to active role permissions.
- Keep permission keys stable and machine-readable, such as `users.read` and `roles.manage`.
- Enforce authorization in Go handlers/services before every protected read or mutation.
- Treat TypeScript permission checks as UX optimization only, never security enforcement.
- Protect last-administrator and self-lockout invariants in service methods and tests.
- Keep audit events for login failures, role changes, permission changes, and assignments.
- Test guest, authenticated unauthorized, authorized, invalid input, and destructive invariant cases.
- Consult the installed Laravel for Go authentication and authorization documentation before framework API changes.
