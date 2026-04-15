# Exercise 02 — depends_on and Healthchecks

**Goal:** Understand why `depends_on` alone is not enough and how healthchecks solve it.

---

## The Problem

`depends_on` only ensures the *container starts* before another. It doesn't wait for the service inside the container to be ready. A database container can be "started" but still initialising for several seconds.

---

## Part A — depends_on Without Healthcheck (may fail)

Create this `docker-compose.yml`:

```yaml
version: "3.8"

services:
  db:
    image: mongo
    environment:
      - MONGO_INITDB_ROOT_USERNAME=admin
      - MONGO_INITDB_ROOT_PASSWORD=admin

  app:
    image: mongo    # reusing mongo image just to run mongosh
    depends_on:
      - db
    command: >
      mongosh
      mongodb://admin:admin@db:27017
      --authenticationDatabase admin
      --eval "db.adminCommand('ping')"
    restart: on-failure
```

Run it:
```bash
docker compose up
docker compose logs app
```

The `app` service may fail or succeed depending on timing. On a slow machine, `db` is still starting when `app` tries to connect.

Tear down:
```bash
docker compose down
```

---

## Part B — depends_on With Healthcheck (reliable)

Update your `docker-compose.yml`:

```yaml
version: "3.8"

services:
  db:
    image: mongo
    environment:
      - MONGO_INITDB_ROOT_USERNAME=admin
      - MONGO_INITDB_ROOT_PASSWORD=admin
    healthcheck:
      test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 10s

  app:
    image: mongo
    depends_on:
      db:
        condition: service_healthy    # wait for healthcheck to pass
    command: >
      mongosh
      mongodb://admin:admin@db:27017
      --authenticationDatabase admin
      --eval "db.adminCommand('ping')"
```

Run it:
```bash
docker compose up
```

Watch the output. The `app` service now **waits** until `db` passes the healthcheck before starting.

Check health status:
```bash
docker compose ps
# Look for "(healthy)" in the Status column
```

---

## Healthcheck Fields Explained

| Field | Meaning |
|-------|---------|
| `test` | Command to run. Exit 0 = healthy, non-zero = unhealthy |
| `interval` | How often to run the check |
| `timeout` | How long to wait for the command to complete |
| `retries` | How many consecutive failures before marking unhealthy |
| `start_period` | Grace period after container starts before failures count |

---

## Questions

1. What is the difference between `depends_on: db` and `depends_on: db: condition: service_healthy`?
2. Why do we need `start_period` for databases?
3. What happens if a container never becomes healthy — does Compose keep waiting forever?
