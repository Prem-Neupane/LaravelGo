## Mermaid

```mermaid
flowchart TD
    browser[Browser] --> middleware[Web Middleware]
    middleware --> session[Session Auth]
    session --> inertia[Inertia Middleware]
    inertia --> handler[Route Handler]
    handler --> service[Application Service]
    service --> database[(MySQL)]
    handler --> response[Inertia Response]
    response --> page[React Page]
```

## Eraser DSL

```eraser
Browser [icon: monitor]
Web Middleware [icon: shield]
Session Auth [icon: lock]
Inertia Middleware [icon: layers]
Route Handler [icon: code]
Application Service [icon: function]
MySQL [icon: database]
React Page [icon: react]

Browser > Web Middleware: HTTP request
Web Middleware > Session Auth
Session Auth > Inertia Middleware
Inertia Middleware > Route Handler
Route Handler > Application Service
Application Service > MySQL: query or transaction
Route Handler > React Page: Inertia response
```

## Why this shape

The request crosses middleware before reaching application code. The handler stays thin; domain work belongs in services, and persistence belongs behind models or repositories.
