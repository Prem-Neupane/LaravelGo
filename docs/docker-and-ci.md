# Docker and CI/CD Plan

## Local Docker Compose

Provide `docker-compose.yml` with:

- `app`: production-shaped Laravel Go image, port `8000`, health endpoint `/up`.
- `mysql`: MySQL 8.x with persistent volume, healthcheck, database/user/password variables, and no host-public password defaults.
- `redis`: optional cache/queue service with healthcheck.
- `queue`: same app image running the queue worker command.
- `vite`: development-only frontend server profile if needed; production image serves built assets.

Use `.env.example` for variable names and keep secrets in local `.env` or deployment secret stores. Containers must use service DNS names such as `mysql` and `redis`, not `127.0.0.1`.

## Production image

Use a multi-stage Dockerfile:

1. Node stage installs from `package-lock.json` and runs the Vite Plus production build.
2. Go stage downloads modules, builds a static application binary, and does not copy secrets.
3. Runtime stage contains only the binary, required views, migrations/schema assets, and built public assets.

Run as a non-root user, expose `8000`, use `/up` for health checks, and keep queue execution as a separate process/container using the same image.

## GitHub Actions

Workflow order:

1. Check out repository and configure Node and Go versions from repository manifests.
2. Install frontend dependencies with `npm ci`.
3. Run `gofmt -l`, `go vet ./...`, `go test ./...`, `npm run check`, `npm run types:check`, and `npm run build`.
4. Build image with commit SHA as immutable tag and branch/release tags only when applicable.
5. Scan image with Trivy and fail on configured high/critical vulnerabilities.
6. Authenticate to Docker Hub with `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN`; push image tags.
7. Authenticate to AWS using GitHub OIDC and an IAM role; log in to ECR and push the same image digest.

Required repository configuration:

- Secrets: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN`.
- Variables: Docker Hub image name, AWS region, AWS account ID, ECR repository name.
- OIDC trust policy restricted to this repository and approved branch/tag subjects.
- Never store AWS access keys or registry passwords in workflow files.

Docker Hub and ECR must receive the same commit-derived image tag and digest so deployments are reproducible.
