# Chapter 04 — Images

> Level: Beginner | Understanding layers unlocks smarter Dockerfiles

---

## How Image Layers Work

Every instruction in a Dockerfile that modifies the filesystem creates a new **layer**. Layers are stacked on top of each other to form the final image.

```
┌─────────────────────────────┐  ← Layer 5: CMD ["node", "server.js"]
├─────────────────────────────┤  ← Layer 4: COPY . .
├─────────────────────────────┤  ← Layer 3: RUN npm install
├─────────────────────────────┤  ← Layer 2: COPY package*.json ./
├─────────────────────────────┤  ← Layer 1: WORKDIR /app
└─────────────────────────────┘  ← Base:    FROM node:20-alpine
```

Each layer only stores the **diff** (what changed) from the layer below. This is why images can share layers — if two images both use `FROM node:20-alpine`, they share the base layers on disk.

---

## Layer Caching

This is one of the most important things to understand about Docker builds.

When you run `docker build`, Docker checks each instruction against its **build cache**. If nothing changed, it reuses the cached layer instead of rebuilding it. This makes rebuilds extremely fast.

**Cache is invalidated when:**
- The instruction itself changes
- Any file referenced by `COPY` or `ADD` changes
- A previous layer's cache was invalidated (all subsequent layers are rebuilt)

### The Classic Ordering Mistake

```dockerfile
# SLOW — copies everything first, then installs
FROM node:20-alpine
WORKDIR /app
COPY . .                  # cache busted every time ANY file changes
RUN npm install           # reinstalls ALL dependencies every build
```

```dockerfile
# FAST — copies package files first (rarely change)
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./     # only busted when package.json changes
RUN npm install           # cached unless dependencies changed
COPY . .                  # copies source code last
```

With the fast version, `npm install` is only re-run when `package.json` changes. Editing your source code doesn't bust the npm install cache.

**Rule:** Copy dependency manifests first, install dependencies, then copy source code.

---

## Inspecting Images

```bash
# List all local images
docker images
docker image ls

# Show image layers and their sizes
docker history my-app:1.0

# Detailed JSON metadata
docker inspect my-app:1.0

# Show image ID only
docker images -q

# Filter by name
docker images node
```

Example `docker history` output:
```
IMAGE          CREATED        CREATED BY                                SIZE
a1b2c3d4e5f6   2 minutes ago  CMD ["node" "server.js"]                  0B
b2c3d4e5f6a7   2 minutes ago  COPY . . # buildkit                       4.2kB
c3d4e5f6a7b8   5 minutes ago  RUN npm install                           12.4MB
d4e5f6a7b8c9   5 minutes ago  COPY package*.json ./                     512B
e5f6a7b8c9d0   5 minutes ago  WORKDIR /app                              0B
f6a7b8c9d0e1   2 weeks ago    /bin/sh -c #(nop) FROM node:20-alpine     7.6MB
```

---

## Tagging Images

Tags let you version and identify images.

```bash
# Tag during build
docker build -t my-app:1.0 .
docker build -t my-app:latest .

# Tag an existing image
docker tag my-app:1.0 my-app:stable
docker tag my-app:1.0 myusername/my-app:1.0   # ready for Docker Hub
```

Tag format: `[registry/][username/]name[:tag]`

If you omit the tag, Docker uses `latest`. Don't rely on `latest` in production — always use explicit version tags.

---

## Docker Hub

Docker Hub is the default public registry. You can push and pull images.

**Login:**
```bash
docker login
# enter your Docker Hub username and password
```

**Push an image:**
```bash
docker tag my-app:1.0 yourusername/my-app:1.0
docker push yourusername/my-app:1.0
```

**Pull a specific tag:**
```bash
docker pull yourusername/my-app:1.0
```

**Pull from a specific registry:**
```bash
docker pull registry.example.com/myorg/my-app:1.0
```

---

## Removing Images

```bash
docker rmi my-app:1.0               # remove by name:tag
docker rmi a1b2c3d4e5f6             # remove by ID
docker rmi $(docker images -q)      # remove all images (careful!)
docker image prune                  # remove dangling images only
docker image prune -a               # remove all unused images
```

A **dangling image** is one with no tag (shows as `<none>`). These accumulate when you rebuild with the same tag — the old image loses its tag.

---

## Image Size Tips

Check the sizes of common base images:
```bash
docker pull ubuntu:22.04     # ~77MB
docker pull debian:slim      # ~80MB  
docker pull node:20          # ~1.1GB
docker pull node:20-alpine   # ~130MB
docker pull node:20-slim     # ~240MB
docker pull alpine:3.19      # ~7MB
```

Use smaller base images whenever possible. Alpine-based images are the most common choice. Multi-stage builds (Chapter 09) can shrink images even further.

---

## Quick Reference

| Command | What it does |
|---------|-------------|
| `docker images` | List local images |
| `docker history <image>` | Show layers |
| `docker inspect <image>` | Full metadata |
| `docker build -t name:tag .` | Build and tag |
| `docker tag <src> <dest>` | Add a tag |
| `docker push <image>` | Push to registry |
| `docker pull <image>` | Pull from registry |
| `docker rmi <image>` | Remove image |
| `docker image prune` | Remove dangling images |

---

## Next Chapter

In [Chapter 05](../chapter-05-networking/README.md) you'll learn how containers communicate with each other and the outside world.
