# Exercise 01 — Layer Caching in Action

**Goal:** See the difference between a cache-friendly and cache-unfriendly Dockerfile.

---

## Setup

Create a folder `cache-test` with the following files:

**`package.json`:**
```json
{
  "name": "cache-test",
  "version": "1.0.0",
  "dependencies": {
    "express": "^4.18.0"
  }
}
```

**`server.js`:**
```js
const express = require('express');
const app = express();
app.get('/', (req, res) => res.send('Hello!'));
app.listen(3000);
```

---

## Part A — Bad Dockerfile (cache-unfriendly)

**`Dockerfile.bad`:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY . .
RUN npm install
CMD ["node", "server.js"]
```

**Build it twice:**
```bash
docker build -t cache-test-bad -f Dockerfile.bad .
```

Now edit `server.js` — change `'Hello!'` to `'Hello World!'`:
```bash
docker build -t cache-test-bad -f Dockerfile.bad .
```

Watch the output. You'll see `npm install` runs again even though dependencies didn't change. Every layer after `COPY . .` is rebuilt.

---

## Part B — Good Dockerfile (cache-friendly)

**`Dockerfile.good`:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
CMD ["node", "server.js"]
```

**Build it twice:**
```bash
docker build -t cache-test-good -f Dockerfile.good .
```

Edit `server.js` again — change the message back to `'Hello!'`:
```bash
docker build -t cache-test-good -f Dockerfile.good .
```

Notice: `npm install` shows `CACHED` this time. Only `COPY . .` and `CMD` are re-executed.

---

## Compare Build Times

Do a few rebuilds of each and compare how long they take when only source code changes.

---

## Questions

1. In the bad Dockerfile, why does changing `server.js` cause `npm install` to re-run?
2. In the good Dockerfile, why does changing `server.js` NOT cause `npm install` to re-run?
3. What would happen in the good Dockerfile if you changed `package.json`?
4. What instruction would you use `--no-cache` flag with, and when would you need it?
