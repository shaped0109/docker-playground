# Chapter 05 — Networking

> Level: Intermediate | How containers talk to each other and the outside world

---

## Why Networking Matters

By default, containers are isolated — they can't talk to each other. To build multi-container apps (like an API + database), you need to understand Docker networking.

---

## Network Drivers

Docker supports several network types (drivers):

### bridge (default)

The default network for standalone containers. When you run a container without specifying a network, it joins the default `bridge` network.

- Containers can reach each other **by IP address only** (not by name) on the default bridge
- Not recommended for multi-container apps — use a custom bridge instead

### Custom Bridge (recommended)

Create your own bridge network. Containers on the same custom bridge can reach each other **by container name** (DNS resolution is automatic).

```bash
docker network create my-network
docker run -d --name app --network my-network my-app
docker run -d --name db --network my-network mongo
# app can reach db at hostname "db"
```

### host

The container shares the host's network stack directly. No isolation.

```bash
docker run --network host nginx
# nginx binds to port 80 on the host directly, no -p needed
```

Use cases: performance-sensitive apps, network debugging. Not available on Docker Desktop (Mac/Windows).

### none

No networking. The container is completely isolated.

```bash
docker run --network none ubuntu
```

Use case: security-sensitive batch jobs that don't need network access.

---

## Port Publishing

Containers run in their own network namespace. To make a port accessible from outside, you **publish** it.

```bash
# Map host port 8080 to container port 3000
docker run -p 8080:3000 my-app

# Map multiple ports
docker run -p 8080:3000 -p 9229:9229 my-app

# Map to all interfaces (default) or specific IP
docker run -p 0.0.0.0:8080:3000 my-app   # all interfaces
docker run -p 127.0.0.1:8080:3000 my-app  # localhost only

# Let Docker choose the host port (random)
docker run -P my-app   # publishes all EXPOSED ports to random host ports
```

Find out what port was assigned:
```bash
docker port my-app
```

---

## Container DNS

On a custom bridge network, Docker runs an internal DNS server. Containers can resolve each other by name.

```bash
docker network create app-net

docker run -d --name backend --network app-net node-api
docker run -d --name frontend --network app-net nginx

# frontend can reach backend at: http://backend:3000
# backend can reach frontend at: http://frontend:80
```

This is how Docker Compose works internally — it creates a network for your services automatically.

---

## Network Commands

```bash
# List networks
docker network ls

# Create a network
docker network create my-network
docker network create --driver bridge my-bridge

# Inspect a network (see connected containers, IP ranges)
docker network inspect my-network

# Connect a running container to a network
docker network connect my-network my-container

# Disconnect a container from a network
docker network disconnect my-network my-container

# Remove a network (all containers must be disconnected first)
docker network rm my-network

# Remove all unused networks
docker network prune
```

---

## Hands-On Example — Two Containers Communicating

```bash
# Create a custom network
docker network create demo-net

# Start a simple HTTP server
docker run -d --name server --network demo-net \
  -e PORT=8080 \
  node:20-alpine sh -c "node -e \"
    const http = require('http');
    http.createServer((req, res) => {
      res.end('Response from server container');
    }).listen(8080, '0.0.0.0', () => console.log('listening'));
  \""

# Start a client container and call the server by name
docker run --rm --network demo-net \
  node:20-alpine sh -c "
    const http = require('http');
    http.get('http://server:8080', res => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => console.log(data));
    });
  " node -e "..."
```

Or simpler — use curl:
```bash
docker run --rm --network demo-net curlimages/curl curl http://server:8080
```

The key: `server` (the container name) is resolvable as a hostname on `demo-net`.

---

## Quick Reference

| Command | What it does |
|---------|-------------|
| `docker network ls` | List networks |
| `docker network create <name>` | Create a network |
| `docker network inspect <name>` | Inspect a network |
| `docker network connect <net> <container>` | Connect container to network |
| `docker network rm <name>` | Remove a network |
| `docker network prune` | Remove unused networks |
| `docker run --network <name>` | Run container on a network |
| `docker run -p host:container` | Publish a port |

---

## Next Chapter

In [Chapter 06](../chapter-06-volumes/README.md) you'll learn how to persist data beyond the lifetime of a container.
