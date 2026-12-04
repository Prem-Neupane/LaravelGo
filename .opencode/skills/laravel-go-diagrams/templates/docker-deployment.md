## Mermaid

```mermaid
flowchart LR
    browser[Browser] --> app[app :8000]
    app --> mysql[(mysql :3306)]
    app --> redis[(redis :6379)]
    queue[queue worker] --> mysql
    queue --> redis
    migrate[migrate job] --> mysql
    migrate --> app
```

## Eraser DSL

```eraser
Browser [icon: monitor]
App [icon: container]
MySQL [icon: database]
Redis [icon: database]
Queue Worker [icon: container]
Migration Job [icon: container]

Browser > App: published host port
App > MySQL: mysql:3306
App > Redis: redis:6379
Queue Worker > MySQL: mysql:3306
Queue Worker > Redis: redis:6379
Migration Job > MySQL: migrate --force
Migration Job > App: completed successfully
```

## Why this shape

Only the app needs a published HTTP port. Internal services communicate over Compose DNS names, while migrations complete before app and queue startup.
