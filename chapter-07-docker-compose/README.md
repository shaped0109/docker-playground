# Chapter 07 — Docker Compose

> Level: Intermediate | Managing multi-container apps as a single unit

---

## What is Docker Compose?

Docker Compose lets you define and run **multiple containers as a single application** using a YAML file called `docker-compose.yml`.

Without Compose, you'd need to run multiple `docker run` commands, manually create networks, manage volumes, and remember all the flags. Compose handles all of that from one file.

```bash
docker compose up       # start everything
docker compose down     # stop and remove everything
```

---

## The `docker-compose.yml` Structure

```yaml
version: "3.8"            # Compose file format version

services:                 # define your containers here
  web:                    # service name (also its hostname on the network)
    image: nginx
    ports:
      - "8080:80"

  api:
    build: ./api          # build from a Dockerfile in ./api
    ports:
      - "3000:3000"
    environment:
      - NODE_ENV=production
    depends_on:
      - db

  db:
    image: mongo
    volumes:
      - db-data:/data/db

volumes:                  # named volumes
  db-data:

networks:                 # custom networks (optional — Compose creates one by default)
  app-net:
```

---

## Key Fields Explained

### `image` vs `build`

```yaml
services:
  web:
    image: nginx:latest          # pull from registry

  api:
    build: .                     # build Dockerfile in current directory
    # or more explicit:
    build:
      context: ./api
      dockerfile: Dockerfile.prod
```

### `ports`

```yaml
ports:
  - "8080:80"          # host:container
  - "127.0.0.1:3000:3000"   # bind to localhost only
```

### `environment` — Inline Variables

```yaml
environment:
  - NODE_ENV=production
  - PORT=3000
  - DB_HOST=db          # service name works as hostname
```

### `env_file` — Variables from a File

```yaml
env_file:
  - .env                # load variables from .env file
```

Your `.env` file:
```
NODE_ENV=production
PORT=3000
DB_PASSWORD=secret
```

Keep `.env` out of version control (add to `.gitignore`).

### `volumes`

```yaml
services:
  db:
    volumes:
      - db-data:/data/db      # named volume
      - ./config:/app/config  # bind mount

volumes:
  db-data:              # declare named volumes at top level
```

### `depends_on`

```yaml
services:
  api:
    depends_on:
      - db              # start db before api
```

**Important:** `depends_on` only waits for the container to *start*, not for the service inside it to be *ready*. Use `healthcheck` to wait for readiness.

### `healthcheck` + `depends_on` with condition

```yaml
services:
  db:
    image: mongo
    healthcheck:
      test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 10s

  api:
    depends_on:
      db:
        condition: service_healthy    # wait until db passes healthcheck
```

### `restart`

```yaml
restart: always          # always restart if it stops
restart: on-failure      # only restart on non-zero exit code
restart: unless-stopped  # restart always except when manually stopped
restart: "no"            # never restart (default)
```

---

## Docker Compose Commands

```bash
# Start all services (in background)
docker compose up -d

# Start and rebuild images first
docker compose up -d --build

# Start a specific service only
docker compose up -d db

# Stop all services (keeps containers)
docker compose stop

# Stop and remove containers, networks (keeps volumes)
docker compose down

# Stop and remove containers, networks, AND volumes
docker compose down -v

# View running services
docker compose ps

# View logs
docker compose logs
docker compose logs -f           # follow
docker compose logs api          # specific service

# Shell into a service
docker compose exec api sh

# Run a one-off command in a service
docker compose run --rm api node migrate.js

# Rebuild images
docker compose build
docker compose build api         # specific service

# Scale a service (run multiple instances)
docker compose up -d --scale api=3
```

---

## Networks in Compose

By default, Compose creates a **single network** for all services. All services can reach each other by their **service name**.

```yaml
services:
  api:
    image: my-api
    # can reach "db" at http://db:27017

  db:
    image: mongo
    # can reach "api" at http://api:3000
```

You can define custom networks for more control:

```yaml
services:
  frontend:
    networks:
      - public
      - internal

  api:
    networks:
      - internal

  db:
    networks:
      - internal

networks:
  public:
  internal:
```

`frontend` can reach `api` and `db`. `api` can reach `db`. But external traffic only reaches `frontend`.

---

## A Minimal Example

```yaml
version: "3.8"

services:
  web:
    image: nginx:alpine
    ports:
      - "8080:80"
    volumes:
      - ./html:/usr/share/nginx/html:ro

  whoami:
    image: traefik/whoami
    ports:
      - "8081:80"
```

Create `html/index.html`:
```html
<h1>Hello from Compose!</h1>
```

Run it:
```bash
docker compose up -d
# visit http://localhost:8080
# visit http://localhost:8081
docker compose down
```

---

## Quick Reference

| Command | What it does |
|---------|-------------|
| `docker compose up -d` | Start all services |
| `docker compose down` | Stop and remove |
| `docker compose down -v` | Stop, remove, delete volumes |
| `docker compose ps` | List services |
| `docker compose logs -f` | Follow logs |
| `docker compose exec <svc> sh` | Shell into service |
| `docker compose build` | Build/rebuild images |
| `docker compose restart <svc>` | Restart a service |

---

## Next Chapter

In [Chapter 08](../chapter-08-real-world-project/README.md) you'll see everything from Chapters 01–07 applied to a real Node.js + MongoDB application.
