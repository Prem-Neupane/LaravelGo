## Mermaid

```mermaid
flowchart LR
    commit[Commit or PR] --> verify[Go and frontend checks]
    verify --> build[Docker build]
    build --> scan[Trivy scan]
    scan --> push[Push immutable SHA image]
    scan -->|fail| stop[Stop pipeline]
```

## Eraser DSL

```eraser
Commit or PR [icon: git-commit]
Verification [icon: check]
Docker Build [icon: docker]
Trivy Scan [icon: shield]
Registry Push [icon: upload]
Pipeline Stop [icon: cross]

Commit or PR > Verification: gofmt, vet, tests, frontend checks
Verification > Docker Build
Docker Build > Trivy Scan
Trivy Scan > Registry Push: no high or critical findings
Trivy Scan > Pipeline Stop: finding
```

## Why this shape

Verification and vulnerability scanning happen before registry publication. The immutable commit SHA makes the Docker Hub and ECR artifacts traceable to source.
