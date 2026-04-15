# Chapter 01 — What is Docker?

> Level: Beginner | No commands in this chapter — concepts only

---

## The Problem Docker Solves

You build an app on your laptop. It works perfectly. You send it to a colleague — it breaks. They're on a different OS, different Node version, different library versions. Sound familiar?

This is the classic **"it works on my machine"** problem.

Docker solves this by packaging your application *and everything it needs to run* into a single unit called a **container**. The container runs the same way everywhere — your laptop, your colleague's machine, a cloud server.

---

## Virtual Machines vs Containers

Before Docker, the standard solution was Virtual Machines (VMs). It's important to understand why containers are different.

```
Virtual Machine                     Container
─────────────────────────────       ─────────────────────────────
┌─────────┐  ┌──────────┐           ┌─────────┐  ┌─────────┐
│  App A  │  │  App B   │           │  App A  │  │  App B  │
├─────────┤  ├──────────┤           ├─────────┤  ├─────────┤
│  Libs   │  │  Libs    │           │  Libs   │  │  Libs   │
├─────────┤  ├──────────┤           └────┬────┘  └────┬────┘
│Guest OS │  │Guest OS  │                │            │
├─────────┴──┴──────────┤           ┌────┴────────────┴────┐
│      Hypervisor       │           │   Container Runtime  │
├───────────────────────┤           ├──────────────────────┤
│      Host OS          │           │      Host OS         │
├───────────────────────┤           ├──────────────────────┤
│      Hardware         │           │      Hardware        │
└───────────────────────┘           └──────────────────────┘
```

| | Virtual Machine | Container |
|---|---|---|
| **Boots** | Full OS (~minutes) | Process start (~seconds) |
| **Size** | GBs | MBs |
| **Isolation** | Full hardware-level | Process-level |
| **Overhead** | High | Very low |
| **Portability** | VM image is large | Image is small, fast to share |

Containers share the host OS kernel. They don't need to boot a full OS — they just start a process. That makes them much lighter and faster than VMs.

---

## Key Concepts

### Image

An **image** is a read-only template. Think of it as a blueprint or a recipe. It contains:
- A base OS layer (e.g. Alpine Linux, Ubuntu)
- Your application code
- All dependencies and libraries
- Configuration and instructions

Images are built once and can be run many times.

### Container

A **container** is a running instance of an image. Think of it as a house built from a blueprint.

- You can run many containers from the same image
- Each container is isolated from others
- When a container stops, its writable layer is discarded (unless you use volumes — Chapter 06)

```
Image (blueprint)  →  Container 1 (running)
                   →  Container 2 (running)
                   →  Container 3 (stopped)
```

### Docker Engine

The **Docker Engine** is the core software that makes containers work. It has two parts:

- **Docker Daemon** (`dockerd`) — runs in the background, manages containers and images
- **Docker Client** (`docker`) — the CLI you use to talk to the daemon

When you type `docker run nginx`, the client sends that instruction to the daemon, which does the actual work.

### Docker Registry

A **registry** is a storage and distribution system for images. The default public registry is **Docker Hub** (`hub.docker.com`).

When you run `docker pull nginx`, Docker downloads the nginx image from Docker Hub.

You can also run a private registry for your organisation.

```
Your Machine                   Docker Hub
┌──────────────────┐           ┌──────────────────┐
│  Docker Client   │  push →   │  nginx:latest    │
│  Docker Daemon   │  ← pull   │  node:20-alpine  │
│  Local Images    │           │  mongo:latest    │
└──────────────────┘           └──────────────────┘
```

---

## How Docker Works — The Full Picture

```
docker run nginx
      │
      ▼
Docker Client
      │  sends command
      ▼
Docker Daemon
      │
      ├─ Is image available locally? ──Yes──► Create container
      │
      └─ No ──► Pull from Docker Hub ──► Create container
```

---

## Summary

| Term | What it is |
|------|-----------|
| **Image** | Blueprint / read-only template |
| **Container** | Running instance of an image |
| **Docker Engine** | The software that runs containers |
| **Docker Daemon** | Background service managing everything |
| **Docker Client** | The `docker` CLI you type commands into |
| **Docker Hub** | Public registry of images |
| **Registry** | Storage for images (public or private) |

---

## Next Chapter

You now understand *what* Docker is and *why* it exists. In [Chapter 02](../chapter-02-first-steps/README.md), you'll run your first containers and learn the essential commands.
