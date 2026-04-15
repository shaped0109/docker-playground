# Exercise 02 — Secrets and Environment Variables

**Goal:** Move hardcoded credentials out of docker-compose.yml into a proper .env file.

---

## The Problem

Look at `chapter-08-real-world-project/docker-compose.yml`. The credentials are hardcoded:

```yaml
environment:
  - MONGO_INITDB_ROOT_USERNAME=admin
  - MONGO_INITDB_ROOT_PASSWORD=admin
```

Anyone who sees this file (including in version control) knows the credentials.

---

## Task

Create a version of the Compose file that uses an `.env` file for all sensitive values.

---

## Steps

**1. Create `chapter-08-real-world-project/.env`:**

```bash
# MongoDB credentials
MONGO_ROOT_USERNAME=admin
MONGO_ROOT_PASSWORD=admin

# Mongo Express credentials
ME_USERNAME=admin
ME_PASSWORD=admin

# App config
PORT=3000
NODE_ENV=production
```

**2. Create `chapter-08-real-world-project/.env.example`** (safe to commit — no real values):

```bash
# Copy this to .env and fill in real values
MONGO_ROOT_USERNAME=
MONGO_ROOT_PASSWORD=
ME_USERNAME=
ME_PASSWORD=
PORT=3000
NODE_ENV=production
```

**3. Create `docker-compose.env.yml`** that uses the `.env` file:

```yaml
version: "3.8"

services:
  mongo-db:
    image: mongo:7.0.5
    container_name: mongo-db
    restart: always
    ports:
      - "27017:27017"
    environment:
      - MONGO_INITDB_ROOT_USERNAME=${MONGO_ROOT_USERNAME}
      - MONGO_INITDB_ROOT_PASSWORD=${MONGO_ROOT_PASSWORD}
    healthcheck:
      test: ["CMD", "mongosh", "--eval", "db.adminCommand('ping')"]
      interval: 10s
      timeout: 5s
      retries: 5
      start_period: 10s

  mongo-express:
    image: mongo-express:latest
    container_name: mongo-express
    restart: on-failure
    ports:
      - "8081:8081"
    environment:
      - ME_CONFIG_MONGODB_ADMINUSERNAME=${MONGO_ROOT_USERNAME}
      - ME_CONFIG_MONGODB_ADMINPASSWORD=${MONGO_ROOT_PASSWORD}
      - ME_CONFIG_MONGODB_SERVER=mongo-db
      - ME_CONFIG_BASICAUTH_USERNAME=${ME_USERNAME}
      - ME_CONFIG_BASICAUTH_PASSWORD=${ME_PASSWORD}
    depends_on:
      mongo-db:
        condition: service_healthy

  app:
    build: .
    container_name: user-profile-api
    restart: on-failure
    ports:
      - "3000:3000"
    env_file:
      - .env
    environment:
      - MONGO_URI=mongodb://${MONGO_ROOT_USERNAME}:${MONGO_ROOT_PASSWORD}@mongo-db:27017/userprofiles?authSource=admin
    depends_on:
      mongo-db:
        condition: service_healthy
```

**4. Test it:**

```bash
docker compose -f docker-compose.env.yml up -d
docker compose -f docker-compose.env.yml ps
curl http://localhost:3000/api/health
docker compose -f docker-compose.env.yml down -v
```

**5. Add `.env` to `.gitignore`:**

```bash
echo ".env" >> .gitignore
```

---

## Questions

1. What is the difference between `env_file` and `environment` in a Compose service?
2. Why should `.env.example` be committed but `.env` should not?
3. Compose automatically reads `.env` from the same directory. What does this mean for variable substitution in `docker-compose.yml`?
4. In a real production environment, what would you use instead of an `.env` file for secrets?
