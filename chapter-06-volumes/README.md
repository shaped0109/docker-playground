# Chapter 06 — Volumes

> Level: Intermediate | Persisting data beyond the container lifecycle

---

## The Problem — Containers Are Ephemeral

When a container is removed (`docker rm`), **everything inside it is gone**. Including any data it wrote to its filesystem — database files, uploaded files, logs.

This is by design. Containers are meant to be stateless and replaceable. But real applications need to store data somewhere. That's where **volumes** come in.

---

## Three Storage Options

### 1. Volumes (Managed by Docker)

Docker manages the storage location on the host. You reference volumes by name.

```bash
docker run -v my-data:/app/data nginx
```

- Stored at `/var/lib/docker/volumes/` on Linux
- Completely managed by Docker — you don't need to know the path
- Can be shared between containers
- Easiest to backup and migrate
- **Recommended for production data**

### 2. Bind Mounts

You specify an exact path on your host machine. Docker maps it into the container.

```bash
docker run -v /home/user/mydata:/app/data nginx
# or using --mount (more explicit)
docker run --mount type=bind,source=/home/user/mydata,target=/app/data nginx
```

- You control where data lives on the host
- Great for development — mount your source code into the container
- The host path must exist
- **Recommended for development**

### 3. tmpfs (In-Memory)

Data is stored in the host's memory only. Fastest but not persisted at all — gone when the container stops.

```bash
docker run --tmpfs /app/cache nginx
```

Use case: sensitive temporary data (tokens, secrets) that shouldn't touch disk.

---

## Named Volumes in Detail

```bash
# Create a named volume
docker volume create my-db-data

# Use it when running a container
docker run -d \
  --name mongo \
  -v my-db-data:/data/db \
  mongo

# The volume persists even if the container is removed
docker rm mongo
docker volume ls    # my-db-data is still there

# Start a new container using the same volume — data is intact
docker run -d \
  --name mongo-new \
  -v my-db-data:/data/db \
  mongo
```

---

## Volume Commands

```bash
# List all volumes
docker volume ls

# Create a volume
docker volume create my-volume

# Inspect a volume (shows where it's stored on the host)
docker volume inspect my-volume

# Remove a volume
docker volume rm my-volume

# Remove all unused volumes (careful — this deletes data)
docker volume prune
```

---

## Bind Mounts for Development

This is one of the most useful Docker patterns for developers. Mount your local source code into a container so changes are reflected immediately without rebuilding.

```bash
docker run -d \
  -p 3000:3000 \
  -v $(pwd)/src:/app/src \    # bind mount source code
  --name dev-server \
  my-node-app
```

Any change you make to `./src` on your machine is immediately visible inside the container at `/app/src`.

### Read-Only Bind Mounts

Prevent the container from writing back to the host:

```bash
docker run -v $(pwd)/config:/app/config:ro my-app
```

---

## Sharing Volumes Between Containers

Multiple containers can mount the same volume:

```bash
docker volume create shared-logs

docker run -d --name app -v shared-logs:/app/logs my-app
docker run -d --name log-reader -v shared-logs:/logs:ro log-viewer
```

`app` writes logs, `log-reader` reads them — both through the same volume.

---

## Comparison Table

| Feature | Named Volume | Bind Mount | tmpfs |
|---------|-------------|-----------|-------|
| Managed by Docker | Yes | No | Yes |
| Persists after container removed | Yes | Yes (it's a host path) | No |
| Host path visible to you | No (Docker manages) | Yes | No |
| Best for | Production data | Dev source code, config | Sensitive temp data |
| Portable | Yes | No (host path dependent) | N/A |

---

## Quick Reference

| Command | What it does |
|---------|-------------|
| `docker volume ls` | List volumes |
| `docker volume create <name>` | Create a volume |
| `docker volume inspect <name>` | Inspect a volume |
| `docker volume rm <name>` | Remove a volume |
| `docker volume prune` | Remove unused volumes |
| `-v name:/path` | Mount a named volume |
| `-v /host/path:/container/path` | Bind mount |
| `-v /host/path:/container/path:ro` | Read-only bind mount |

---

## Next Chapter

In [Chapter 07](../chapter-07-docker-compose/README.md) you'll combine networking and volumes with Docker Compose to manage multi-container applications.
