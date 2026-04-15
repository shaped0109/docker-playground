# Exercise 02 — Inspecting Images

**Goal:** Understand what's inside an image using Docker's inspection tools.

---

## Steps

**1. Pull a few images to inspect:**

```bash
docker pull node:20-alpine
docker pull nginx:latest
docker pull ubuntu:22.04
```

**2. Compare sizes:**

```bash
docker images
```

Note the SIZE column. Alpine-based images are much smaller.

**3. Inspect node:20-alpine layers:**

```bash
docker history node:20-alpine
```

You'll see all the layers that went into building the official Node.js Alpine image — most were created by the Node.js team, not you.

**4. Inspect your own image:**

Build the example from Chapter 03 if you haven't already, then:

```bash
docker history my-node-app:1.0
```

Identify which layers came from the base image and which you added.

**5. Full image metadata:**

```bash
docker inspect node:20-alpine
```

This returns a large JSON object. Find these fields:
- `Architecture` — what CPU architecture this image supports
- `Os` — what OS
- `Config.ExposedPorts` — documented ports
- `Config.Env` — environment variables baked into the image
- `Config.Cmd` — default command

Use `jq` to filter if you have it:
```bash
docker inspect node:20-alpine | jq '.[0].Config.Env'
```

---

## Challenge — Dangling Images

**1. Build the same image twice with slightly different content:**

```bash
# First build
docker build -t dangle-test:latest .

# Change a line in your Dockerfile or source
# Second build (same tag)
docker build -t dangle-test:latest .
```

**2. Check for dangling images:**

```bash
docker images -a
```

You'll see an image with `<none>` for repository and tag. This is a dangling image.

**3. Clean them up:**

```bash
docker image prune
```

---

## Questions

1. Why does `node:20-alpine` have many layers even though you didn't write those Dockerfile instructions?
2. What is a dangling image and when do they appear?
3. If two of your images both use `FROM node:20-alpine`, do they each store a separate copy of those base layers? How does Docker handle this?
