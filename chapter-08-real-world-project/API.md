# User Profile API

REST API for managing user profiles, backed by MongoDB.

**Base URL:** `http://localhost:3000`

---

## Table of Contents

- [Data Model](#data-model)
- [Endpoints](#endpoints)
  - [List All Users](#1-list-all-users)
  - [Get User by ID](#2-get-user-by-id)
  - [Create User](#3-create-user)
  - [Update User](#4-update-user)
  - [Delete User](#5-delete-user)
  - [Health Check](#6-health-check)
- [Error Responses](#error-responses)
- [Running the API](#running-the-api)

---

## Data Model

| Field         | Type     | Required | Constraints               | Description                     |
|---------------|----------|----------|---------------------------|---------------------------------|
| `_id`         | ObjectId | auto     | —                         | MongoDB document ID (auto)      |
| `name`        | String   | Yes      | trimmed                   | Full name of the user           |
| `email`       | String   | Yes      | unique, lowercase, trimmed | Email address (must be unique) |
| `phoneNumber` | String   | Yes      | trimmed                   | Contact phone number            |
| `createdAt`   | Date     | auto     | —                         | Timestamp of creation (auto)    |
| `updatedAt`   | Date     | auto     | —                         | Timestamp of last update (auto) |

---

## Endpoints

### 1. List All Users

Retrieve all user profiles, sorted by newest first.

```
GET /api/users
```

**Response `200 OK`**

```json
[
  {
    "_id": "663f1a2b4e7c2a001f3d9abc",
    "name": "Alice Smith",
    "email": "alice@example.com",
    "phoneNumber": "+1234567890",
    "createdAt": "2024-05-11T10:00:00.000Z",
    "updatedAt": "2024-05-11T10:00:00.000Z"
  }
]
```

---

### 2. Get User by ID

Retrieve a single user profile by its MongoDB ID.

```
GET /api/users/:id
```

**Path Parameters**

| Parameter | Type     | Description         |
|-----------|----------|---------------------|
| `id`      | ObjectId | MongoDB document ID |

**Response `200 OK`**

```json
{
  "_id": "663f1a2b4e7c2a001f3d9abc",
  "name": "Alice Smith",
  "email": "alice@example.com",
  "phoneNumber": "+1234567890",
  "createdAt": "2024-05-11T10:00:00.000Z",
  "updatedAt": "2024-05-11T10:00:00.000Z"
}
```

**Response `404 Not Found`**

```json
{ "error": "User not found" }
```

**Response `400 Bad Request`**

```json
{ "error": "Invalid ID" }
```

---

### 3. Create User

Create a new user profile.

```
POST /api/users
```

**Request Headers**

```
Content-Type: application/json
```

**Request Body**

```json
{
  "name": "Alice Smith",
  "email": "alice@example.com",
  "phoneNumber": "+1234567890"
}
```

| Field         | Required | Description          |
|---------------|----------|----------------------|
| `name`        | Yes      | Full name            |
| `email`       | Yes      | Unique email address |
| `phoneNumber` | Yes      | Contact phone number |

**Response `201 Created`**

```json
{
  "_id": "663f1a2b4e7c2a001f3d9abc",
  "name": "Alice Smith",
  "email": "alice@example.com",
  "phoneNumber": "+1234567890",
  "createdAt": "2024-05-11T10:00:00.000Z",
  "updatedAt": "2024-05-11T10:00:00.000Z"
}
```

**Response `409 Conflict`** — email already in use

```json
{ "error": "Email already exists" }
```

**Response `400 Bad Request`** — validation failed

```json
{ "error": "UserProfile validation failed: name: Path `name` is required." }
```

---

### 4. Update User

Update an existing user profile. Only the fields provided in the body are updated.

```
PUT /api/users/:id
```

**Path Parameters**

| Parameter | Type     | Description         |
|-----------|----------|---------------------|
| `id`      | ObjectId | MongoDB document ID |

**Request Headers**

```
Content-Type: application/json
```

**Request Body** — include only the fields to update

```json
{
  "phoneNumber": "+9876543210"
}
```

**Response `200 OK`** — returns the updated document

```json
{
  "_id": "663f1a2b4e7c2a001f3d9abc",
  "name": "Alice Smith",
  "email": "alice@example.com",
  "phoneNumber": "+9876543210",
  "createdAt": "2024-05-11T10:00:00.000Z",
  "updatedAt": "2024-05-12T08:30:00.000Z"
}
```

**Response `404 Not Found`**

```json
{ "error": "User not found" }
```

**Response `400 Bad Request`**

```json
{ "error": "Validation error message" }
```

---

### 5. Delete User

Permanently delete a user profile.

```
DELETE /api/users/:id
```

**Path Parameters**

| Parameter | Type     | Description         |
|-----------|----------|---------------------|
| `id`      | ObjectId | MongoDB document ID |

**Response `200 OK`**

```json
{ "message": "User deleted" }
```

**Response `404 Not Found`**

```json
{ "error": "User not found" }
```

**Response `400 Bad Request`**

```json
{ "error": "Invalid ID" }
```

---

### 6. Health Check

Check that the server is running.

```
GET /health
```

**Response `200 OK`**

```json
{ "status": "OK" }
```

---

## Error Responses

| Status | Meaning                                               |
|--------|-------------------------------------------------------|
| `400`  | Bad request — invalid ID format or validation failed  |
| `404`  | Resource not found                                    |
| `409`  | Conflict — duplicate email                            |
| `500`  | Internal server error                                 |

---

## Running the API

### With Docker Compose (recommended)

```bash
docker compose up --build
```

| Service          | URL                                 |
|------------------|-------------------------------------|
| User Profile API | http://localhost:3000               |
| Mongo Express UI | http://localhost:8081 (admin/admin) |

### Locally (requires MongoDB running)

```bash
export MONGO_URI="mongodb://admin:admin@localhost:27017/userprofiles?authSource=admin"
npm run dev
```

### Example with curl

```bash
# Create a user
curl -X POST http://localhost:3000/api/users \
  -H "Content-Type: application/json" \
  -d '{"name":"Alice Smith","email":"alice@example.com","phoneNumber":"+1234567890"}'

# List all users
curl http://localhost:3000/api/users

# Get by ID
curl http://localhost:3000/api/users/663f1a2b4e7c2a001f3d9abc

# Update
curl -X PUT http://localhost:3000/api/users/663f1a2b4e7c2a001f3d9abc \
  -H "Content-Type: application/json" \
  -d '{"phoneNumber":"+9876543210"}'

# Delete
curl -X DELETE http://localhost:3000/api/users/663f1a2b4e7c2a001f3d9abc
```
