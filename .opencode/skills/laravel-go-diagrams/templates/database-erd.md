## Mermaid

```mermaid
erDiagram
    USERS ||--o{ ROLE_USER : assigned
    ROLES ||--o{ ROLE_USER : contains
    ROLES ||--o{ PERMISSION_ROLE : grants
    PERMISSIONS ||--o{ PERMISSION_ROLE : included
    USERS {
        bigint id PK
        string email UK
        boolean active
    }
    ROLES {
        bigint id PK
        string name UK
        boolean active
    }
    PERMISSIONS {
        bigint id PK
        string name UK
    }
```

## Eraser DSL

```eraser
USERS {
    id bigint PK
    email string UK
    active boolean
}
ROLES {
    id bigint PK
    name string UK
    active boolean
}
PERMISSIONS {
    id bigint PK
    name string UK
}
ROLE_USER {
    role_id bigint FK
    user_id bigint FK
}
PERMISSION_ROLE {
    permission_id bigint FK
    role_id bigint FK
}

USERS.role_id <> ROLE_USER.user_id
ROLES.id <> ROLE_USER.role_id
ROLES.id <> PERMISSION_ROLE.role_id
PERMISSIONS.id <> PERMISSION_ROLE.permission_id
```

## Why this shape

Pivots preserve many-to-many relationships and unique permission keys keep authorization rules stable. Active state is stored on users and roles so access can be revoked without deleting history.
