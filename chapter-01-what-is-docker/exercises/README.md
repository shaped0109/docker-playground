# Chapter 01 — Exercises

These exercises don't involve Docker commands yet. They're here to check your understanding and set up your environment.

---

## Exercise 01 — Verify Your Installation

Run the following commands and confirm you get output similar to what's shown.

```bash
docker --version
```

Expected output (version may differ):
```
Docker version 25.0.3, build 4debf41
```

```bash
docker compose version
```

Expected output:
```
Docker Compose version v2.24.6
```

```bash
docker info
```

This gives detailed info about your Docker environment. Look for:
- `Server Version`
- `Containers: X running`
- `Images: X`

If `docker info` returns a permission error on Linux, your user may not be in the `docker` group:
```bash
sudo usermod -aG docker $USER
# then log out and back in
```

---

## Exercise 02 — Concept Check

Answer these in your head (or write them down):

1. What is the difference between an **image** and a **container**?
2. Why are containers faster to start than virtual machines?
3. When you run `docker pull ubuntu`, where does Docker download the image from?
4. What is the Docker Daemon responsible for?
5. Can you run multiple containers from the same image at the same time?

> Answers are in the chapter README if you need to check.

---

## Exercise 03 — Explore Docker Hub

Visit [hub.docker.com](https://hub.docker.com) (no account needed to browse).

Search for the following images and note:
- How many downloads each has
- What tags are available (e.g. `latest`, `alpine`, `lts`)
- The official description

Images to search:
1. `nginx`
2. `node`
3. `mongo`
4. `ubuntu`

You'll use all of these in upcoming chapters.

---

Completed this chapter? Move on to [Chapter 02 — First Steps](../../chapter-02-first-steps/README.md).
