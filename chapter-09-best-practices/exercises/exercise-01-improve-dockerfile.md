# Exercise 01 — Improve the Chapter 08 Dockerfile

**Goal:** Apply best practices to the real-world project's Dockerfile.

---

## Starting Point

The original Dockerfile is at `chapter-08-real-world-project/Dockerfile`.

Read it carefully and identify what could be improved.

---

## Task

Create an improved `Dockerfile.improved` in `chapter-08-real-world-project/` that applies:

1. **Multi-stage build** — separate build stage and runtime stage
2. **Non-root user** — use the built-in `node` user
3. **Health check** — add a `HEALTHCHECK` instruction
4. **Pinned base image** — use `node:20-alpine` instead of `node:25-alpine`

---

## Steps

**1. Write the improved Dockerfile:**

Use the example at `chapter-09-best-practices/examples/Dockerfile.multistage` as a reference.

**2. Build both versions and compare sizes:**

```bash
cd chapter-08-real-world-project

# Build original
docker build -t api-original -f Dockerfile .

# Build improved
docker build -t api-improved -f Dockerfile.improved .

# Compare
docker images | grep api-
```

**3. Run the improved version:**

```bash
docker run -d \
  -p 3000:3000 \
  -e MONGO_URI=mongodb://localhost:27017/test \
  -e PORT=3000 \
  --name api-test \
  api-improved

docker ps       # check health status after ~30s
```

**4. Verify the process runs as non-root:**

```bash
docker exec api-test whoami
# should print: node
```

**5. Clean up:**

```bash
docker stop api-test && docker rm api-test
docker rmi api-original api-improved
```

---

## Questions

1. How much smaller is the improved image? What accounts for the size difference?
2. Why does the improved Dockerfile need `COPY --from=builder /app/dist ./dist` — what is `--from=builder`?
3. In the multi-stage build, does the final image contain the TypeScript source files? Why or why not?
4. What happens to the `builder` stage? Is it stored as an image?
