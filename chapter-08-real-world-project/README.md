# Chapter 08 — Real World Project

> Level: Intermediate | Everything from Chapters 01–07 applied to a real application

---

## What You're Building

A production-style **User Profile API** built with:

- **Node.js + TypeScript** — REST API (CRUD operations on user profiles)
- **MongoDB** — Database for storing user data
- **Mongo Express** — Web-based database admin UI
- **Docker Compose** — Orchestrates all three services

This is a real multi-container application with proper health checks, dependency ordering, environment configuration, and persistent storage.

---

## Architecture

```
┌──────────────────────────────────────────────────────┐
│                   docker network                      │
│                                                       │
│  ┌──────────────┐    ┌──────────────┐                │
│  │   app:3000   │───►│  mongo-db    │                │
│  │  (Node.js)   │    │  :27017      │                │
│  └──────────────┘    └──────┬───────┘                │
│         │                   │                        │
│  ┌──────────────┐           │ (volume)               │
│  │mongo-express │◄──────────┘                        │
│  │   :8081      │                                    │
│  └──────────────┘                                    │
└──────────────────────────────────────────────────────┘
       │              │
    :3000           :8081
  (API calls)    (Admin UI)
```

---

## The Dockerfile — Line by Line

```dockerfile
# Use official Node.js LTS image
FROM node:25-alpine
```
Alpine-based — small and fast. Node.js 25 LTS is pinned explicitly (not `latest`).

```dockerfile
# Set working directory inside container
WORKDIR /app
```
All subsequent instructions run relative to `/app`. Creates the directory if it doesn't exist.

```dockerfile
# Copy dependency files first (for cache efficiency)
COPY package*.json ./
```
Only copies `package.json` and `package-lock.json`. Source code is **not** copied yet. This is the layer caching trick from Chapter 04 — `npm install` won't re-run unless these files change.

```dockerfile
# Copy application source code
COPY . .
```
Now copy everything else. If only source files changed, Docker reuses the cached `npm install` layer above.

```dockerfile
# Install dev dependencies (needed for TypeScript build)
RUN npm install
RUN npm run build
```
Installs everything (including TypeScript) and compiles TypeScript to JavaScript in `dist/`.

```dockerfile
# Install only production dependencies
RUN npm install --production
```
Removes dev dependencies (like TypeScript) from `node_modules`. The compiled JS is already in `dist/` — we no longer need the compiler at runtime.

```dockerfile
EXPOSE 3000
CMD ["npm", "start"]
```
Documents the port and sets the start command.

---

## The docker-compose.yml — Line by Line

```yaml
version: "3.8"
```
Compose file format version. 3.8 supports healthchecks with `condition`.

### Service: mongo-db

```yaml
mongo-db:
  image: mongo:latest
  container_name: mongo-db
  restart: always
  ports:
    - "27017:27017"
```
Uses the official MongoDB image. `restart: always` means Docker will restart this container if it crashes or if Docker itself restarts.

```yaml
  environment:
    - MONGO_INITDB_ROOT_USERNAME=admin
    - MONGO_INITDB_ROOT_PASSWORD=admin
```
Creates a root admin user on first startup. **In production, use Docker secrets or an `.env` file — never hardcode credentials.**

```yaml
  healthcheck:
    test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
    interval: 10s
    timeout: 5s
    retries: 5
    start_period: 10s
```
Pings MongoDB every 10 seconds. Other services wait for this to pass before starting (see `condition: service_healthy` below).

### Service: mongo-express

```yaml
mongo-express:
  image: mongo-express:latest
  restart: on-failure
  ports:
    - "8081:8081"
  depends_on:
    mongo-db:
      condition: service_healthy
```
Only starts after `mongo-db` is healthy. `restart: on-failure` retries if it crashes (common during startup race conditions).

### Service: app

```yaml
app:
  build: .
  container_name: user-profile-api
  ports:
    - "3000:3000"
  environment:
    - MONGO_URI=mongodb://admin:admin@mongo-db:27017/userprofiles?authSource=admin
    - PORT=3000
  depends_on:
    mongo-db:
      condition: service_healthy
```

Notice `MONGO_URI` uses `mongo-db` as the hostname — this works because all three services are on the same Compose network, and Docker DNS resolves `mongo-db` to the MongoDB container's IP.

---

## Running the Project

**1. Navigate to this chapter:**

```bash
cd chapter-08-real-world-project
```

**2. Start all services:**

```bash
docker compose up -d
```

Watch Compose start services in order: `mongo-db` first, then `mongo-express` and `app` once MongoDB is healthy.

**3. Check all services are running:**

```bash
docker compose ps
```

All three should show `Up (healthy)` or `Up`.

**4. Test the API:**

```bash
# Health check
curl http://localhost:3000/api/health

# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "email": "alice@example.com"}'

# Get all users
curl http://localhost:3000/api/users
```

**5. Open Mongo Express:**

Visit `http://localhost:8081`
- Username: `admin`
- Password: `admin`

You can browse the database, see the `userprofiles` collection, and view documents.

**6. View logs:**

```bash
docker compose logs -f app        # API logs
docker compose logs -f mongo-db   # MongoDB logs
```

**7. Stop everything:**

```bash
docker compose down
```

---

## API Reference

See [API.md](../API.md) for the full endpoint documentation.

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/health` | Health check |
| GET | `/api/users` | List all users |
| GET | `/api/users/:id` | Get user by ID |
| POST | `/api/users` | Create a user |
| PUT | `/api/users/:id` | Update a user |
| DELETE | `/api/users/:id` | Delete a user |

---

## Exercises

See the [exercises folder](./exercises/) for hands-on tasks with this project.

---

## What You've Applied

| Chapter | Concept | Where it's used |
|---------|---------|-----------------|
| 03 | Dockerfile | `./Dockerfile` |
| 04 | Layer caching | `COPY package*.json` before `COPY . .` |
| 05 | Networking | Service names as hostnames (`mongo-db`) |
| 06 | Volumes | MongoDB data persistence |
| 07 | Compose | `docker-compose.yml`, healthchecks, depends_on |

---

## Next Chapter

In [Chapter 09](../chapter-09-best-practices/README.md) you'll learn how to improve this Dockerfile and Compose file using production best practices.
