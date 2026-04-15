# Chapter 09 — Best Practices

> Level: Intermediate | Writing Dockerfiles and Compose files that are secure, efficient, and maintainable

---

## 1. Use a .dockerignore File

Always include a `.dockerignore`. Without it, `COPY . .` sends everything to the Docker daemon — including `node_modules`, `.git`, `.env` files, and large build artifacts.

```
# .dockerignore
node_modules
.git
.env
*.log
dist
coverage
.DS_Store
```

**Why it matters:** A missing `.dockerignore` can:
- Make builds slow (sending hundreds of MBs unnecessarily)
- Leak secrets into images (`.env` files)
- Bust the cache more often (unrelated files trigger rebuilds)

---

## 2. Pin Image Versions

```dockerfile
# Bad — "latest" changes without warning
FROM node:latest
FROM mongo:latest

# Good — explicit and reproducible
FROM node:20.11.0-alpine3.19
FROM mongo:7.0.5
```

Using `latest` means your image might build differently next week. Pin to a specific version in production so builds are reproducible.

For development you can use a minor version tag (`node:20-alpine`) as a reasonable balance.

---

## 3. Run as a Non-Root User

By default, processes inside containers run as `root`. This is a security risk — if an attacker escapes the container, they'd have root on the host.

```dockerfile
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Create a non-root user and switch to it
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser

EXPOSE 3000
CMD ["node", "server.js"]
```

The `node:` official images include a built-in `node` user:

```dockerfile
# Even simpler — use the built-in node user
USER node
```

---

## 4. Multi-Stage Builds

Multi-stage builds let you use one image for building and a smaller, cleaner image for running. The final image only contains what's needed at runtime.

```dockerfile
# Stage 1: Build
FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build          # compiles TypeScript to dist/

# Stage 2: Runtime (much smaller)
FROM node:20-alpine AS runtime

WORKDIR /app

# Only copy what we need to run the app
COPY package*.json ./
RUN npm install --production    # no dev dependencies
COPY --from=builder /app/dist ./dist   # compiled output only

USER node
EXPOSE 3000
CMD ["node", "dist/index.js"]
```

**Result:** The runtime image doesn't contain TypeScript, ts-node, test frameworks, or source maps — just the compiled JavaScript and production dependencies.

```bash
# See the size difference
docker build -t app-singlestage .
docker build -t app-multistage -f Dockerfile.multistage .
docker images | grep app-
```

---

## 5. One Process per Container

Each container should run a single process with a single responsibility:

```
# Good
container: api         (runs Node.js server)
container: db          (runs MongoDB)
container: worker      (runs background jobs)

# Bad
container: app-server  (runs Node.js + MongoDB + cron + nginx all at once)
```

This makes each container:
- Easier to scale independently
- Easier to replace/update
- Easier to reason about

---

## 6. Use COPY Instead of ADD

```dockerfile
# Bad — ADD has implicit behaviour (extracts tars, downloads URLs)
ADD . .

# Good — COPY is explicit
COPY . .
```

Only use `ADD` when you specifically need its extra features (tar extraction, URL download).

---

## 7. Combine RUN Commands

```dockerfile
# Bad — 3 layers, each one stores the intermediate state
RUN apt-get update
RUN apt-get install -y curl git
RUN apt-get clean

# Good — 1 layer, clean up in the same step
RUN apt-get update \
    && apt-get install -y curl git \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*
```

Cleaning up in the same `RUN` instruction actually reduces the layer size. Cleaning in a separate `RUN` doesn't help — the previous layer already captured the cache files.

---

## 8. Avoid Storing Secrets in Images

Never put secrets in Dockerfiles or docker-compose.yml directly.

```dockerfile
# NEVER do this
ENV DB_PASSWORD=supersecret
RUN curl -H "Authorization: Bearer mytoken" https://api.example.com
```

These are baked into the image and visible to anyone who has it.

**In development — use an `.env` file:**

```yaml
# docker-compose.yml
services:
  app:
    env_file:
      - .env          # .env is in .gitignore
```

```bash
# .env (never commit this)
DB_PASSWORD=supersecret
API_TOKEN=mytoken
```

**In production — use Docker secrets, environment injection at runtime, or a secrets manager.**

---

## 9. Add HEALTHCHECK to Dockerfiles

You can add health checks directly in the Dockerfile (not just Compose):

```dockerfile
HEALTHCHECK --interval=30s --timeout=5s --start-period=10s --retries=3 \
  CMD curl -f http://localhost:3000/api/health || exit 1
```

This allows Docker (and orchestrators like Swarm/Kubernetes) to know if your container is actually healthy.

---

## 10. Improving the Chapter 08 Dockerfile

Compare the original Dockerfile with an improved version:

**Original (in chapter-08-real-world-project/Dockerfile):**
```dockerfile
FROM node:25-alpine
WORKDIR /app
COPY package*.json ./
COPY . .
RUN npm install
RUN npm run build
RUN npm install --production
EXPOSE 3000
CMD ["npm", "start"]
```

**Improved:**
```dockerfile
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

FROM node:20-alpine AS runtime
WORKDIR /app
COPY package*.json ./
RUN npm install --production
COPY --from=builder /app/dist ./dist
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
USER appuser
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=5s --start-period=15s --retries=3 \
  CMD wget -qO- http://localhost:3000/api/health || exit 1
CMD ["node", "dist/index.js"]
```

Improvements:
- Multi-stage build (smaller final image)
- Non-root user
- Health check built in
- Pinned minor version (20, not 25)

---

## Summary Checklist

- [ ] `.dockerignore` exists and covers `node_modules`, `.git`, `.env`
- [ ] Image versions are pinned (not `latest`)
- [ ] Dependency files copied before source code (cache efficiency)
- [ ] Non-root user (`USER node` or custom user)
- [ ] Multi-stage build for compiled languages
- [ ] No secrets in Dockerfile or Compose (use `.env` or secrets manager)
- [ ] `HEALTHCHECK` defined
- [ ] `RUN` commands combined and cleaned up
- [ ] One process per container

---

## Congratulations

You've completed the Docker Playground. You now understand:
- What containers are and how they work
- How to write and build Dockerfiles
- How image layers and caching work
- How containers communicate over networks
- How to persist data with volumes
- How to orchestrate multi-container apps with Compose
- How to apply security and efficiency best practices

The next step is applying this knowledge to your own projects.
