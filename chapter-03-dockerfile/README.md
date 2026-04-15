# Chapter 03 — Dockerfile

> Level: Beginner | You'll build your first custom image

---

## What is a Dockerfile?

A Dockerfile is a plain text file with step-by-step instructions that tell Docker how to build an image. Every instruction creates a new **layer** in the image (more on layers in Chapter 04).

When you run `docker build`, Docker reads the Dockerfile top to bottom and executes each instruction.

---

## Dockerfile Instructions

### FROM — Base Image

Every Dockerfile starts with `FROM`. It defines the starting point — the base image your image is built on.

```dockerfile
FROM node:20-alpine
FROM ubuntu:22.04
FROM python:3.12-slim
```

`alpine` images are minimal Linux distributions (~5MB). `slim` images are stripped-down versions of the official image. Use these in production for smaller, faster images.

### WORKDIR — Set Working Directory

Sets the working directory inside the container for all subsequent instructions.

```dockerfile
WORKDIR /app
```

If the directory doesn't exist, Docker creates it. After this, commands like `RUN`, `COPY`, and `CMD` operate relative to `/app`.

### COPY — Copy Files from Host to Image

```dockerfile
COPY package.json .
COPY package*.json ./
COPY src/ ./src/
COPY . .
```

The first argument is the source path (on your machine, relative to the build context).
The second argument is the destination inside the image.

### ADD — Like COPY but More

```dockerfile
ADD archive.tar.gz /app/        # automatically extracts tar files
ADD https://example.com/file .  # can download from URLs
```

**Rule of thumb:** Use `COPY` unless you specifically need `ADD`'s extra features.

### RUN — Execute Commands During Build

```dockerfile
RUN apt-get update && apt-get install -y curl
RUN npm install
RUN npm run build
```

Each `RUN` creates a new image layer. Combine related commands with `&&` to reduce layers:

```dockerfile
# Bad — 3 layers
RUN apt-get update
RUN apt-get install -y curl
RUN apt-get clean

# Good — 1 layer
RUN apt-get update && apt-get install -y curl && apt-get clean
```

### ENV — Environment Variables

Set environment variables that are available both during the build and when the container runs.

```dockerfile
ENV NODE_ENV=production
ENV PORT=3000
ENV DB_HOST=localhost
```

Access them in your app as `process.env.NODE_ENV` (Node.js) or `$NODE_ENV` (shell).

### ARG — Build-Time Variables

Like `ENV` but only available during the build, not when the container runs.

```dockerfile
ARG NODE_VERSION=20
FROM node:${NODE_VERSION}-alpine
```

Pass at build time:
```bash
docker build --build-arg NODE_VERSION=18 .
```

### EXPOSE — Document Ports

```dockerfile
EXPOSE 3000
EXPOSE 80
```

This is documentation — it tells anyone reading the Dockerfile what port the app uses. It does **not** actually publish the port. You still need `-p` when running the container.

### CMD — Default Command

Defines the default command to run when the container starts.

```dockerfile
CMD ["node", "server.js"]
CMD ["npm", "start"]
CMD ["nginx", "-g", "daemon off;"]
```

Always use the **exec form** (JSON array) rather than shell form:

```dockerfile
# Shell form — bad (runs via /bin/sh -c, signal handling issues)
CMD npm start

# Exec form — good (runs directly, proper signal handling)
CMD ["npm", "start"]
```

`CMD` can be overridden when running the container:
```bash
docker run my-image node other-script.js
```

### ENTRYPOINT — Main Executable

Similar to `CMD` but harder to override. Sets the container's main process.

```dockerfile
ENTRYPOINT ["node", "server.js"]
```

**CMD vs ENTRYPOINT:**

```dockerfile
ENTRYPOINT ["node"]
CMD ["server.js"]          # default argument to ENTRYPOINT
```

Running `docker run my-image` executes `node server.js`.
Running `docker run my-image other.js` executes `node other.js`.

---

## A Complete Dockerfile — Annotated

```dockerfile
# Start from Node.js 20 on Alpine Linux
FROM node:20-alpine

# Set /app as the working directory inside the container
WORKDIR /app

# Copy only package files first (see Chapter 04 for why)
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application code
COPY . .

# Document that the app listens on port 3000
EXPOSE 3000

# Command to start the application
CMD ["node", "server.js"]
```

---

## .dockerignore

Just like `.gitignore`, `.dockerignore` tells Docker what to exclude from the **build context** (the files sent to the Docker daemon when you run `docker build`).

Create a `.dockerignore` file next to your Dockerfile:

```
node_modules
.git
.env
*.log
dist
coverage
```

Without `.dockerignore`, `COPY . .` would copy `node_modules` (potentially hundreds of MBs) into the build context, making builds slow.

---

## Building an Image

```bash
# Build an image and tag it
docker build -t my-app:1.0 .

# The . is the build context (current directory)
# -t tags it as my-app version 1.0

# Build with a specific Dockerfile name
docker build -t my-app -f Dockerfile.prod .

# Build without using cache
docker build --no-cache -t my-app .
```

After building:
```bash
docker images              # see your new image
docker run my-app:1.0      # run it
```

---

## Quick Reference

|--------------|---------------------------------------------|
| Instruction  | Purpose                                     |
|--------------|---------------------------------------------|
| `FROM`       | Base image                                  |
| `WORKDIR`    | Set working directory                       |
| `COPY`       | Copy files from host                        |
| `ADD`        | Copy + extract tar + download URLs          |
| `RUN`        | Run commands during build                   |
| `ENV`        | Set environment variables (build + runtime) |
| `ARG`        | Set build-time variables only               |
| `EXPOSE`     | Document the port (informational)           |
| `CMD`        | Default command (overridable)               |
| `ENTRYPOINT` | Main process (hard to override)             |
|--------------|---------------------------------------------|

---

## Next Chapter

In [Chapter 04](../chapter-04-images/README.md) you'll learn how image layers and caching work — and why the order of instructions in your Dockerfile matters a lot.
