# Exercise 01 — Hello World

**Goal:** Run your first container and understand what happened.

---

## Steps

**1. Run the hello-world container:**

```bash
docker run hello-world
```

**2. Read the output carefully.** It explains exactly what Docker did to make that message appear.

**3. Check that the container ran and exited:**

```bash
docker ps -a
```

You should see `hello-world` with status `Exited (0)`.

**4. Remove the stopped container:**

```bash
docker rm <container-id-or-name>
```

Tip: You can use just the first 3 characters of the container ID.

**5. Remove the image:**

```bash
docker rmi hello-world
```

**6. Run it again — Docker will pull the image again:**

```bash
docker run hello-world
```

---

## Questions to Answer

1. What does `Exited (0)` mean in `docker ps -a`?
2. After you removed the image and ran `docker run hello-world` again, what did Docker do automatically?
3. What would happen if you ran `docker run hello-world` 5 times in a row without cleaning up?

---

## Expected Final State

```bash
docker ps -a        # should show hello-world container (exited)
docker images       # should show hello-world image
```
