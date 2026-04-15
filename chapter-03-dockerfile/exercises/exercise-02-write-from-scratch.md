# Exercise 02 — Write a Dockerfile from Scratch

**Goal:** Write your own Dockerfile without referencing the example.

---

## Task

Create a simple Python HTTP server in a container.

**1. Create a new folder:**

```bash
mkdir my-python-app
cd my-python-app
```

**2. Create the Python server (`app.py`):**

```python
from http.server import HTTPServer, BaseHTTPRequestHandler

class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        self.send_response(200)
        self.send_header('Content-Type', 'text/plain')
        self.end_headers()
        self.wfile.write(b'Hello from Python in Docker!\n')

    def log_message(self, format, *args):
        print(f"[{self.address_string()}] {format % args}")

if __name__ == '__main__':
    server = HTTPServer(('0.0.0.0', 8000), Handler)
    print('Serving on port 8000')
    server.serve_forever()
```

**3. Write a Dockerfile** (do this yourself — don't copy from the examples).

Requirements:
- Use `python:3.12-slim` as the base image
- Set `/app` as the working directory
- Copy `app.py` into the image
- Expose port `8000`
- Start the server with `CMD`

**4. Build and run:**

```bash
docker build -t my-python-app .
docker run -d -p 8000:8000 --name python-server my-python-app
curl http://localhost:8000
```

**5. Clean up:**

```bash
docker stop python-server && docker rm python-server
```

---

## Checklist

Before building, verify your Dockerfile has:
- [ ] `FROM` with a specific base image
- [ ] `WORKDIR` to set the working directory
- [ ] `COPY` to copy `app.py`
- [ ] `EXPOSE` to document the port
- [ ] `CMD` in exec form (JSON array)

---

## Stretch Goal

Add an `ENV` variable `SERVER_PORT=8000` and use it in your Python code:

```python
import os
PORT = int(os.environ.get('SERVER_PORT', 8000))
```

Then run the container with a different port via environment variable:

```bash
docker run -d -p 9000:9000 -e SERVER_PORT=9000 my-python-app
curl http://localhost:9000
```
