# Exercise 02 — Bind Mount for Development

**Goal:** Use a bind mount to reflect live code changes in a running container.

---

## Setup

Use the example from Chapter 03 (`chapter-03-dockerfile/examples/`).

---

## Steps

**1. Build the image (if you haven't already):**

```bash
cd chapter-03-dockerfile/examples
docker build -t my-node-app:1.0 -f Dockerfile.basic .
```

**2. Run with a bind mount on the source file:**

```bash
docker run -d \
  -p 3000:3000 \
  -v $(pwd)/server.js:/app/server.js \
  --name dev-app \
  my-node-app:1.0
```

**3. Test the current response:**

```bash
curl http://localhost:3000
# Hello from Docker! Running Node.js v20.x.x
```

**4. Edit `server.js` on your host — change the message:**

```js
res.end(`Hello from LIVE editing! Running Node.js ${process.version}\n`);
```

**5. Restart the container process to pick up the change:**

```bash
docker restart dev-app
curl http://localhost:3000
# Hello from LIVE editing! Running Node.js v20.x.x
```

The change was picked up **without rebuilding the image**.

**6. Clean up:**

```bash
docker stop dev-app && docker rm dev-app
```

---

## Part B — Read-Only Mount

**1. Mount a config file as read-only:**

Create a file `config.json`:
```json
{
  "appName": "MyApp",
  "version": "1.0.0"
}
```

Run the container with a read-only bind mount:
```bash
docker run -d \
  -p 3000:3000 \
  -v $(pwd)/config.json:/app/config.json:ro \
  --name ro-app \
  my-node-app:1.0
```

**2. Try to write to the mounted file from inside the container:**

```bash
docker exec ro-app sh -c "echo 'hacked' > /app/config.json"
```

This should fail with "Read-only file system".

**3. Clean up:**

```bash
docker stop ro-app && docker rm ro-app
```

---

## Questions

1. Why did you have to `docker restart` for the change to take effect in Node.js? In what scenarios would changes be reflected without a restart?
2. What is the risk of using a bind mount in production vs a named volume?
3. Why would you want a read-only mount for config files?
