# Exercise 01 — Data Persistence with Named Volumes

**Goal:** Prove that named volumes survive container removal.

---

## Part A — Without a Volume (data is lost)

**1. Start a MongoDB container without a volume:**

```bash
docker run -d --name mongo-novolume \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=admin \
  mongo
```

**2. Insert some data:**

```bash
docker exec -it mongo-novolume mongosh \
  -u admin -p admin --authenticationDatabase admin \
  --eval "db.getSiblingDB('test').users.insertOne({name: 'Alice', email: 'alice@example.com'})"
```

**3. Verify the data is there:**

```bash
docker exec -it mongo-novolume mongosh \
  -u admin -p admin --authenticationDatabase admin \
  --eval "db.getSiblingDB('test').users.find().pretty()"
```

**4. Remove the container:**

```bash
docker rm -f mongo-novolume
```

**5. Start a new MongoDB container (no volume):**

```bash
docker run -d --name mongo-novolume2 \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=admin \
  mongo
```

**6. Try to find the data:**

```bash
docker exec -it mongo-novolume2 mongosh \
  -u admin -p admin --authenticationDatabase admin \
  --eval "db.getSiblingDB('test').users.find().pretty()"
```

The data is **gone** — the container was removed along with its filesystem layer.

**7. Clean up:**

```bash
docker rm -f mongo-novolume2
```

---

## Part B — With a Named Volume (data persists)

**1. Create a volume and start MongoDB with it:**

```bash
docker volume create mongo-data

docker run -d --name mongo-with-volume \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=admin \
  -v mongo-data:/data/db \
  mongo
```

**2. Insert the same data:**

```bash
docker exec -it mongo-with-volume mongosh \
  -u admin -p admin --authenticationDatabase admin \
  --eval "db.getSiblingDB('test').users.insertOne({name: 'Alice', email: 'alice@example.com'})"
```

**3. Remove the container:**

```bash
docker rm -f mongo-with-volume
```

**4. Check the volume is still there:**

```bash
docker volume ls
```

`mongo-data` should still appear.

**5. Start a new MongoDB container with the same volume:**

```bash
docker run -d --name mongo-recovered \
  -e MONGO_INITDB_ROOT_USERNAME=admin \
  -e MONGO_INITDB_ROOT_PASSWORD=admin \
  -v mongo-data:/data/db \
  mongo
```

**6. Find the data — it's still there:**

```bash
docker exec -it mongo-recovered mongosh \
  -u admin -p admin --authenticationDatabase admin \
  --eval "db.getSiblingDB('test').users.find().pretty()"
```

**7. Clean up:**

```bash
docker rm -f mongo-recovered
docker volume rm mongo-data
```

---

## Questions

1. In Part A, where did MongoDB store its data? What happened to it when the container was removed?
2. In Part B, where does Docker store the `mongo-data` volume on your host machine?
3. If you run `docker volume rm mongo-data` before removing the container, what happens?
