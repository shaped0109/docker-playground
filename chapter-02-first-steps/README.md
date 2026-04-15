# Chapter 02 — First Steps

> Level: Beginner | Run every command yourself

---

## Your First Container

Let's skip the theory and run something:

```bash
docker run hello-world
```

You'll see Docker:
1. Look for the `hello-world` image locally — not found
2. Pull it from Docker Hub automatically
3. Create a container and run it
4. Print a confirmation message
5. Exit

That's the full Docker lifecycle in one command.

---

## Essential Commands

### Pulling an Image

Download an image without running it:

```bash
docker pull nginx
docker pull node:20-alpine
docker pull ubuntu:22.04
```

The part after `:` is the **tag** (version). If you omit it, Docker uses `latest`.

### Running a Container

```bash
docker run nginx
```

This starts nginx but your terminal is now attached to it. Press `Ctrl+C` to stop.

**Run in the background (detached mode):**

```bash
docker run -d nginx
```

`-d` means detached — the container runs in the background and you get your terminal back.

**Name your container:**

```bash
docker run -d --name my-nginx nginx
```

Without `--name`, Docker generates a random name (like `admiring_euler`).

**Map a port:**

```bash
docker run -d -p 8080:80 --name my-nginx nginx
```

`-p 8080:80` means: forward port `8080` on your machine to port `80` inside the container.

Now open [http://localhost:8080](http://localhost:8080) — you'll see the nginx welcome page.

### Listing Containers

```bash
# Show only running containers
docker ps

# Show ALL containers (including stopped)
docker ps -a
```

Example output:
```
CONTAINER ID   IMAGE   COMMAND                  CREATED         STATUS         PORTS                  NAMES
a1b2c3d4e5f6   nginx   "/docker-entrypoint.…"   2 minutes ago   Up 2 minutes   0.0.0.0:8080->80/tcp   my-nginx
```

### Stopping and Starting

```bash
docker stop my-nginx      # graceful stop (sends SIGTERM, waits, then SIGKILL)
docker start my-nginx     # restart a stopped container
docker restart my-nginx   # stop then start
```

### Removing Containers

```bash
docker rm my-nginx                # remove a stopped container
docker rm -f my-nginx             # force remove a running container
docker rm $(docker ps -aq)        # remove ALL stopped containers
```

You cannot remove a running container without `-f`.

### Listing and Removing Images

```bash
docker images                     # list all local images
docker rmi nginx                  # remove an image
docker rmi nginx:latest           # remove a specific tag
```

You cannot remove an image if a container (even stopped) is using it. Remove the container first.

### Viewing Logs

```bash
docker logs my-nginx              # show all logs
docker logs -f my-nginx           # follow logs in real time (Ctrl+C to exit)
docker logs --tail 50 my-nginx    # show last 50 lines
```

### Executing Commands Inside a Container

```bash
# Open an interactive shell inside a running container
docker exec -it my-nginx sh

# Run a single command and exit
docker exec my-nginx cat /etc/nginx/nginx.conf
```

`-i` = interactive (keep stdin open)
`-t` = allocate a pseudo-TTY (makes it feel like a real terminal)

Use `sh` for alpine-based images, `bash` for debian/ubuntu-based images.

### Run an Interactive Container

```bash
docker run -it ubuntu:22.04 bash
```

This starts an ubuntu container and drops you into a bash shell. You can install packages, create files, etc. When you type `exit`, the container stops.

---

## The `--rm` Flag

```bash
docker run --rm hello-world
```

`--rm` automatically removes the container when it exits. Useful for one-off commands so you don't accumulate stopped containers.

---

## Quick Reference

| Command | What it does |
|---------|-------------|
| `docker pull <image>` | Download an image |
| `docker run <image>` | Create and start a container |
| `docker run -d` | Run in background |
| `docker run -p host:container` | Map ports |
| `docker run --name <name>` | Give the container a name |
| `docker run --rm` | Auto-remove on exit |
| `docker run -it <image> sh` | Interactive shell |
| `docker ps` | List running containers |
| `docker ps -a` | List all containers |
| `docker stop <name>` | Stop a container |
| `docker start <name>` | Start a stopped container |
| `docker rm <name>` | Remove a container |
| `docker rm -f <name>` | Force remove |
| `docker images` | List local images |
| `docker rmi <image>` | Remove an image |
| `docker logs <name>` | View container logs |
| `docker logs -f <name>` | Follow logs |
| `docker exec -it <name> sh` | Shell into container |

---

## Cleaning Up

```bash
# Remove all stopped containers
docker container prune

# Remove all unused images
docker image prune

# Remove everything unused (containers, images, networks, cache)
docker system prune
```

---

## Next Chapter

You can now run, manage, and inspect containers. In [Chapter 03](../chapter-03-dockerfile/README.md) you'll learn to build your own images by writing a Dockerfile.
