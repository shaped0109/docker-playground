# Exercise 01 — Container-to-Container Communication

**Goal:** Prove that containers on a custom bridge network can reach each other by name.

---

## Part A — Default Bridge (name resolution fails)

**1. Start two containers on the default bridge:**

```bash
docker run -d --name ping-target nginx
docker run -d --name ping-source nginx
```

**2. Try to ping by name:**

```bash
docker exec -it ping-source sh
# Inside the container:
ping ping-target
# This will FAIL — default bridge doesn't support DNS by name
exit
```

**3. Find the IP of ping-target and try by IP:**

```bash
docker inspect ping-target | grep IPAddress
# Note the IP (something like 172.17.0.2)

docker exec -it ping-source sh
ping 172.17.0.2    # this works but you'd have to know the IP
exit
```

**4. Clean up:**

```bash
docker stop ping-target ping-source
docker rm ping-target ping-source
```

---

## Part B — Custom Bridge (name resolution works)

**1. Create a custom network:**

```bash
docker network create demo-net
```

**2. Start the same two containers on the custom network:**

```bash
docker run -d --name ping-target --network demo-net nginx
docker run -d --name ping-source --network demo-net nginx
```

**3. Ping by name:**

```bash
docker exec -it ping-source sh
ping ping-target     # THIS WORKS — Docker DNS resolves the name
exit
```

**4. Verify using curl:**

```bash
docker exec -it ping-source sh
curl http://ping-target:80
# You should see the nginx welcome page HTML
exit
```

**5. Clean up:**

```bash
docker stop ping-target ping-source
docker rm ping-target ping-source
docker network rm demo-net
```

---

## Questions

1. Why did name resolution fail on the default bridge but work on the custom bridge?
2. In the real world project (Chapter 08), the app connects to MongoDB using the hostname `mongo-db`. Why does this work?
3. What is the risk of using IP addresses instead of container names for service discovery?
