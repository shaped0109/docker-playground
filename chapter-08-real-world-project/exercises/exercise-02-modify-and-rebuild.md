# Exercise 02 — Modify and Rebuild

**Goal:** Make a code change to the API and rebuild the Docker image.

---

## Steps

**1. Start the project if not running:**

```bash
cd chapter-08-real-world-project
docker compose up -d
```

**2. Explore the source code:**

```bash
ls app/src/
cat app/src/index.ts          # or main entry file
```

**3. Find the health check endpoint** in the source code.

**4. Add a new field to the health check response.**

For example, find something like:
```ts
res.json({ status: 'ok' });
```

And change it to:
```ts
res.json({ status: 'ok', version: '1.0.0', environment: process.env.NODE_ENV });
```

**5. Rebuild and restart the app service only:**

```bash
docker compose up -d --build app
```

This only rebuilds the `app` image without touching `mongo-db` or `mongo-express`.

**6. Test your change:**

```bash
curl http://localhost:3000/api/health
```

You should see your new fields.

**7. Check the rebuild was fast** thanks to layer caching — `npm install` should have been cached.

---

## Challenge — Add a New Endpoint

Add a `GET /api/stats` endpoint that returns:
```json
{
  "totalUsers": 3,
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

After adding it, rebuild with `docker compose up -d --build app` and test.

---

## Clean Up

```bash
docker compose down -v
```
