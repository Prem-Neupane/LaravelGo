## Mermaid

```mermaid
flowchart LR
    user[User] --> assignment[role_user]
    assignment --> role[Active Role]
    role --> permissionLink[permission_role]
    permissionLink --> permission[Permission]
    permission --> decision{Required permission?}
    decision -->|yes| allow[Allow handler]
    decision -->|no| deny[Deny by default]
```

## Eraser DSL

```eraser
User [icon: user]
role_user [icon: database]
Active Role [icon: shield]
permission_role [icon: database]
Permission [icon: key]
Allow Handler [icon: check]
Deny by Default [icon: cross]

User > role_user: assigned role
role_user > Active Role
Active Role > permission_role
permission_role > Permission
Permission > Allow Handler: permission matches
Permission > Deny by Default: no match
```

## Why this shape

Authentication identifies the user. Authorization resolves active roles and permissions separately. No permission match means denial, even when the user is authenticated.
