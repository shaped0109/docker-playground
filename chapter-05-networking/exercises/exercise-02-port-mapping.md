# Exercise 02 — Port Mapping

**Goal:** Understand how port publishing works and what happens when ports conflict.

---

## Steps

**1. Run nginx with a specific port mapping:**

```bash
docker run -d -p 8080:80 --name nginx-1 nginx
```

Test it:
```bash
curl http://localhost:8080
```

**2. Try to run a second nginx on the same host port:**

```bash
docker run -d -p 8080:80 --name nginx-2 nginx
```

This will **fail** — port 8080 on the host is already taken.

**3. Run it on a different host port:**

```bash
docker run -d -p 8081:80 --name nginx-2 nginx
```

Now both are accessible:
```bash
curl http://localhost:8080
curl http://localhost:8081
```

**4. Let Docker choose the host port:**

```bash
docker run -d -P --name nginx-3 nginx
docker port nginx-3
```

Docker assigns a random available port. Note it and access it in your browser.

**5. Bind to localhost only:**

```bash
docker run -d -p 127.0.0.1:8082:80 --name nginx-4 nginx
```

This is useful in production — the port is only accessible from the local machine, not externally.

**6. List all port mappings:**

```bash
docker ps --format "table {{.Names}}\t{{.Ports}}"
```

**7. Clean up:**

```bash
docker stop nginx-1 nginx-2 nginx-3 nginx-4
docker rm nginx-1 nginx-2 nginx-3 nginx-4
```

---

## Questions

1. Can two containers both listen on port 80 internally? Why?
2. Can two containers both be published on host port 80? Why?
3. What does binding to `127.0.0.1` instead of `0.0.0.0` mean for security?
4. If a container exposes port 80 but you don't use `-p`, can you access it from your browser?
