# Exercise 01 — Run and Explore the Project

**Goal:** Get the full project running and explore it end-to-end.

---

## Steps

**1. Start the project:**

```bash
cd chapter-08-real-world-project
docker compose up -d
```

Wait ~20 seconds for MongoDB to initialise.

**2. Check all three services are running:**

```bash
docker compose ps
```

Expected output:
```
NAME               STATUS          PORTS
mongo-db           Up (healthy)    0.0.0.0:27017->27017/tcp
mongo-express      Up              0.0.0.0:8081->8081/tcp
user-profile-api   Up              0.0.0.0:3000->3000/tcp
```

**3. Explore the API:**

```bash
# Health check
curl http://localhost:3000/api/health

# Create 3 users
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Alice", "email": "alice@example.com"}'

curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Bob", "email": "bob@example.com"}'

curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name": "Carol", "email": "carol@example.com"}'

# List all users
curl http://localhost:3000/api/users
```

**4. View data in Mongo Express:**

Open `http://localhost:8081` (user: `admin`, pass: `admin`).

Navigate to `userprofiles` database → `users` collection. You should see the 3 documents you created.

**5. Explore the running containers:**

```bash
# Shell into the app container
docker compose exec app sh
ls dist/       # compiled TypeScript output
cat package.json
exit

# Shell into MongoDB
docker compose exec mongo-db mongosh \
  -u admin -p admin --authenticationDatabase admin
# Inside mongosh:
show dbs
use userprofiles
show collections
db.users.find().pretty()
exit
```

**6. Watch logs while making requests:**

```bash
docker compose logs -f app &    # run in background
curl http://localhost:3000/api/users
# you'll see request logs appear
```

---

## Data Persistence Check

**1. Note the number of users you created.**

**2. Stop and restart (without `-v`):**

```bash
docker compose down
docker compose up -d
```

**3. Check if users are still there:**

```bash
curl http://localhost:3000/api/users
```

Are they? Look at the Compose file and find why (or why not).

---

## Clean Up

```bash
docker compose down -v    # remove containers AND volumes
```
