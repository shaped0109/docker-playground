# Exercise 01 — Your First docker-compose.yml

**Goal:** Write a Compose file from scratch and experience the workflow.

---

## Task

Create a `docker-compose.yml` that runs:
1. A Redis container (used as a simple key-value store)
2. A redis-commander container (a web UI for Redis)

---

## Steps

**1. Create a working folder:**

```bash
mkdir compose-exercise-1
cd compose-exercise-1
```

**2. Write the `docker-compose.yml`** (do this yourself):

Requirements:
- Service `redis` using image `redis:7-alpine`
  - No ports published (it's internal only)
- Service `redis-ui` using image `rediscommander/redis-commander:latest`
  - Environment: `REDIS_HOSTS=local:redis:6379`
  - Port: `8081:8081`
  - depends_on: `redis`

**3. Start everything:**

```bash
docker compose up -d
```

**4. Check all services are running:**

```bash
docker compose ps
```

**5. Open Redis Commander:**

Visit `http://localhost:8081` in your browser. You should see a Redis web UI.

**6. Check logs:**

```bash
docker compose logs
docker compose logs redis
docker compose logs redis-ui
```

**7. Shell into the redis container:**

```bash
docker compose exec redis sh
redis-cli ping        # should return PONG
redis-cli set mykey "Hello Compose"
redis-cli get mykey   # should return "Hello Compose"
exit
```

**8. Verify the key in the UI:**

Refresh Redis Commander — you should see `mykey` listed.

**9. Tear down:**

```bash
docker compose down
```

Note: the Redis data is gone because we didn't define a volume. Add `-v` flag to also remove volumes if any existed.

---

## Challenge — Add Persistence

Modify your `docker-compose.yml` to:
1. Add a named volume `redis-data`
2. Mount it at `/data` in the `redis` container
3. Add `command: redis-server --appendonly yes` to the redis service (enables persistence)

Now restart, add some keys, restart again, and verify the keys survived.
