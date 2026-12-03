FROM node:24-alpine AS frontend

WORKDIR /src
COPY package.json package-lock.json ./
RUN npm ci
COPY resources ./resources
COPY vite.config.ts tsconfig.json ./
RUN npm run build

FROM golang:1.27-alpine AS backend

WORKDIR /src
COPY go.mod go.sum ./
RUN go mod download
COPY . .
RUN CGO_ENABLED=0 go build -trimpath -ldflags='-s -w' -o /out/laravel-go .

FROM alpine:3.22 AS runtime

RUN apk add --no-cache wget && addgroup -S app && adduser -S -G app app
WORKDIR /app
COPY --from=backend /out/laravel-go ./laravel-go
COPY --from=backend /src/bootstrap ./bootstrap
COPY --from=backend /src/database ./database
COPY --from=backend /src/resources ./resources
COPY --from=frontend /src/public/build ./public/build
RUN chown -R app:app /app
USER app
EXPOSE 8000
ENTRYPOINT ["/app/laravel-go"]
