# Docker Playground

A structured, hands-on learning environment for Docker — from zero to a working multi-container application.

---

## Who is this for?

Anyone who is new to Docker and wants to understand not just the *how* but the *why* behind containers. Each chapter builds on the last, so work through them in order.

---

## Prerequisites

- Docker installed on your machine → [Get Docker](https://docs.docker.com/get-docker/)
- A terminal (bash, zsh, PowerShell, etc.)
- No prior Docker knowledge needed

Verify your installation before starting:

```bash
docker --version
docker compose version
```

---

## How to use this playground

Each chapter has:

- **README.md** — concept explanation, command reference, annotated examples
- **examples/** — ready-to-run code you can inspect and modify
- **exercises/** — hands-on tasks with clear goals and expected output

Work through each chapter's README first, then attempt the exercises. Don't skip chapters — later ones reference concepts introduced earlier.

---

## Chapters

| # | Chapter | Level | What you'll learn |
|---|---------|-------|-------------------|
| 01 | [What is Docker?](chapter-01-what-is-docker/README.md) | Beginner | Containers vs VMs, Docker architecture, key concepts |
| 02 | [First Steps](chapter-02-first-steps/README.md) | Beginner | pull, run, stop, rm — your first containers |
| 03 | [Dockerfile](chapter-03-dockerfile/README.md) | Beginner | Writing and building your own images |
| 04 | [Images](chapter-04-images/README.md) | Beginner | Layers, caching, tagging, Docker Hub |
| 05 | [Networking](chapter-05-networking/README.md) | Intermediate | Port mapping, custom networks, container DNS |
| 06 | [Volumes](chapter-06-volumes/README.md) | Intermediate | Data persistence, bind mounts, named volumes |
| 07 | [Docker Compose](chapter-07-docker-compose/README.md) | Intermediate | Multi-service apps, depends_on, healthchecks |
| 08 | [Real World Project](chapter-08-real-world-project/README.md) | Intermediate | Node.js + MongoDB + Mongo Express — fully explained |
| 09 | [Best Practices](chapter-09-best-practices/README.md) | Intermediate | Security, image size, multi-stage builds |

---

## Learning path

```
Chapter 01 → 02 → 03 → 04
                         ↓
              09 ← 08 ← 07 ← 06 ← 05
```

Chapters 01–04 are pure fundamentals. Chapters 05–07 expand your toolkit. Chapter 08 is where everything comes together in a real project. Chapter 09 is what you apply after you understand the basics.

---

## Tips

- Run every command yourself — reading is not the same as doing
- Break things on purpose — that's how you learn to fix them
- Use `docker ps -a` and `docker images` often to see what's happening
- Clean up regularly with `docker system prune` (removes stopped containers, dangling images)
