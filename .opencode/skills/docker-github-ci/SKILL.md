---
name: docker-github-ci
description: Use when creating Dockerfiles, Compose services, GitHub Actions, image scans, Docker Hub publishing, AWS ECR publishing, or GitHub OIDC deployment workflows.
---

- Build one multi-stage image with Node frontend assets and Go runtime binary.
- Keep app and queue worker as separate processes using the same image.
- Compose services use `mysql` and `redis` DNS names, healthchecks, and persistent MySQL storage.
- Never bake `.env`, credentials, AWS keys, Docker Hub tokens, or GitHub tokens into images.
- CI order: Go formatting check, vet, tests, frontend check, TypeScript check, frontend build, Docker build, Trivy scan, registry pushes.
- Push immutable commit SHA tags to Docker Hub and ECR; use the same digest in both registries.
- Authenticate Docker Hub with repository secrets and AWS with GitHub OIDC plus a restricted IAM role.
- Keep workflow permissions least-privilege and restrict OIDC trust to repository and approved refs.
