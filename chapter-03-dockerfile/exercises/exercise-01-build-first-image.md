# Exercise 01 — Build Your First Image

**Goal:** Build an image from the provided example and run it.

---

## Steps

**1. Navigate to the examples folder:**

```bash
cd chapter-03-dockerfile/examples
```

**2. Look at the files:**

```bash
ls -la
cat Dockerfile.basic
cat server.js
```

Understand what each file does before building.

**3. Build the image:**

```bash
docker build -t my-node-app:1.0 -f Dockerfile.basic .
```

Watch the output carefully — you'll see each instruction execute step by step.

**4. Check the image was created:**

```bash
docker images
```

You should see `my-node-app` with tag `1.0`.

**5. Run the container:**

```bash
docker run -d -p 3000:3000 --name my-app my-node-app:1.0
```

**6. Test it:**

```bash
curl http://localhost:3000
# or open http://localhost:3000 in your browser
```

Expected output:
```
Hello from Docker! Running Node.js v20.x.x
```

**7. Check the logs:**

```bash
docker logs my-app
```

**8. Clean up:**

```bash
docker stop my-app
docker rm my-app
```

---

## Challenge A — ENV Variable

Modify `Dockerfile.basic` to add an environment variable `APP_VERSION=1.0` and print it in the server response.

Rebuild and verify the output changes.

---

## Challenge B — Different Base Image

Change `FROM node:20-alpine` to `FROM node:20` (full Debian-based image).

Rebuild and compare the image sizes:

```bash
docker images
```

The alpine version should be significantly smaller. Why?

---

## Challenge C — .dockerignore

1. Create a file called `secret.txt` with some sensitive content in the examples folder
2. Build the image **without** a `.dockerignore`
3. Shell into the container and check if `secret.txt` is there:
   ```bash
   docker run --rm -it my-node-app:1.0 sh
   ls /app
   ```
4. Add `secret.txt` to `.dockerignore`, rebuild, and check again

This shows why `.dockerignore` matters.
