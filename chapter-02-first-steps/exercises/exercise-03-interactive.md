# Exercise 03 — Interactive Containers

**Goal:** Explore containers interactively and understand their isolation.

---

## Part A — Ubuntu Container

**1. Start an interactive Ubuntu container:**

```bash
docker run -it --name ubuntu-test ubuntu:22.04 bash
```

You are now inside the container. Your prompt changes to something like `root@a1b2c3d4e5f6:/#`.

**2. Explore the container's environment:**

```bash
# Check the OS
cat /etc/os-release

# Check what processes are running (very minimal!)
ps aux

# Check the hostname (it's the container ID)
hostname

# Check network interfaces
ip addr
```

**3. Install something:**

```bash
apt update && apt install -y curl
curl https://example.com
```

**4. Create a file:**

```bash
echo "I exist inside the container" > /tmp/myfile.txt
cat /tmp/myfile.txt
```

**5. Exit the container:**

```bash
exit
```

**6. Start the container again and check your file:**

```bash
docker start -ai ubuntu-test
cat /tmp/myfile.txt
exit
```

The file is still there — the container's filesystem persisted.

**7. Remove the container and create a new one from the same image:**

```bash
docker rm ubuntu-test
docker run -it --name ubuntu-test2 ubuntu:22.04 bash
cat /tmp/myfile.txt    # this will fail — new container, fresh filesystem
exit
docker rm ubuntu-test2
```

This demonstrates that **containers are isolated from each other** even if they use the same image.

---

## Part B — The `--rm` Flag

**1. Run a container that auto-removes itself:**

```bash
docker run --rm -it ubuntu:22.04 bash
```

Create a file, then exit. The container is automatically removed.

```bash
docker ps -a   # ubuntu-test2 is gone
```

---

## Part C — Run a One-Off Command

You don't always need an interactive shell. Run a single command and exit:

```bash
docker run --rm ubuntu:22.04 echo "Hello from inside the container"
docker run --rm ubuntu:22.04 cat /etc/os-release
docker run --rm ubuntu:22.04 ls /usr/bin
```

---

## Questions to Answer

1. When you exited and re-entered `ubuntu-test`, your file was still there. Why? (Hint: the container was *stopped* not *removed*)
2. When you created a second container from the same Ubuntu image, your file was gone. Why?
3. What is the difference between `docker stop` and `docker rm`?
4. In Part A, `ps aux` showed very few processes. Why is that? What would `ps aux` show on your host machine?
