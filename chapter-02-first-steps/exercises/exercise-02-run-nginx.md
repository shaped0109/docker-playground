# Exercise 02 — Run Nginx

**Goal:** Run a real web server in a container and access it from your browser.

---

## Steps

**1. Pull the nginx image:**

```bash
docker pull nginx
```

Note how Docker shows each layer being downloaded separately.

**2. Run nginx in detached mode with port mapping:**

```bash
docker run -d -p 8080:80 --name my-nginx nginx
```

**3. Verify it's running:**

```bash
docker ps
```

You should see `my-nginx` with status `Up` and ports `0.0.0.0:8080->80/tcp`.

**4. Open your browser and go to:**

```
http://localhost:8080
```

You should see the nginx welcome page.

**5. View the nginx logs:**

```bash
docker logs my-nginx
```

Now refresh your browser and run the logs command again — you should see new access log entries.

**6. Follow logs in real time:**

```bash
docker logs -f my-nginx
```

Refresh your browser a few times, watch the log entries appear. Press `Ctrl+C` when done.

**7. Shell into the running container:**

```bash
docker exec -it my-nginx sh
```

Inside the container, explore:
```sh
ls /etc/nginx/
cat /etc/nginx/nginx.conf
cat /usr/share/nginx/html/index.html
exit
```

**8. Stop and remove the container:**

```bash
docker stop my-nginx
docker rm my-nginx
```

---

## Challenge

Run two nginx containers at the same time on different ports:
- `nginx-one` on port `8081`
- `nginx-two` on port `8082`

Verify both are accessible in your browser. Then stop and remove both.

---

## Questions to Answer

1. What does `-p 8080:80` mean? Which is the host port and which is the container port?
2. Why can you access the nginx server at `localhost:8080` even though nginx runs inside an isolated container?
3. What would happen if you tried to start a second container with `-p 8080:80` while the first is still running?
