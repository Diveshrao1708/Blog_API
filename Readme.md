# Blog API

A simple REST API for a blog platform built with Node.js and Express.js. Supports full CRUD operations with JSON file-based data persistence.

---

## How to Run

### Prerequisites
- Node.js installed on your machine

### Steps

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd blog-api

# 2. Install dependencies
npm install

# 3. Start the server
npm start
```

Server will run at `http://localhost:3000`

---

## Project Structure

```
blog-api/
├── index.js          # Server entry point
├── storage.js        # JSON file read/write helper
├── routes/
│   └── posts.js      # All route handlers (CRUD)
├── posts.json        # Auto-created on first post
└── package.json
```

---

## API Documentation

**Base URL:** `http://localhost:3000/api`

### Endpoints

#### Get All Posts
```
GET /api/posts
```
**Query Parameters (optional):**
| Parameter | Description | Example |
|---|---|---|
| `search` | Filter by title keyword | `?search=hello` |
| `author` | Filter by author name | `?author=John Doe` |
| `page` | Page number for pagination | `?page=1` |
| `limit` | Results per page | `?limit=5` |

**Response 200 OK:**
```json
{
  "posts": [
    {
      "id": 1,
      "title": "My First Post",
      "content": "Hello, world!",
      "author": "John Doe",
      "createdAt": "2025-12-11T10:30:00Z",
      "updatedAt": "2025-12-11T10:30:00Z"
    }
  ]
}
```

---

#### Get Single Post
```
GET /api/posts/:id
```

**Response 200 OK:**
```json
{
  "id": 1,
  "title": "My First Post",
  "content": "Hello, world!",
  "author": "John Doe",
  "createdAt": "2025-12-11T10:30:00Z",
  "updatedAt": "2025-12-11T10:30:00Z"
}
```

**Response 404 Not Found:**
```json
{ "error": "Post not found" }
```

---

#### Create Post
```
POST /api/posts
Content-Type: application/json
```

**Request Body:**
```json
{
  "title": "My New Post",
  "content": "This is the content...",
  "author": "Jane Doe"
}
```
> `title` and `content` are required. `author` is optional and defaults to `"Anonymous"`.

**Response 201 Created:**
```json
{
  "id": 2,
  "title": "My New Post",
  "content": "This is the content...",
  "author": "Jane Doe",
  "createdAt": "2025-12-11T11:00:00Z",
  "updatedAt": "2025-12-11T11:00:00Z"
}
```

**Response 400 Bad Request:**
```json
{ "error": "Title and content are required" }
```

---

#### Update Post
```
PUT /api/posts/:id
Content-Type: application/json
```

**Request Body** (all fields optional):
```json
{
  "title": "Updated Title",
  "content": "Updated content..."
}
```

**Response 200 OK:**
```json
{
  "id": 1,
  "title": "Updated Title",
  "content": "Updated content...",
  "author": "John Doe",
  "createdAt": "2025-12-11T10:30:00Z",
  "updatedAt": "2025-12-11T12:00:00Z"
}
```

**Response 404 Not Found:**
```json
{ "error": "Post not found" }
```

---

#### Delete Post
```
DELETE /api/posts/:id
```

**Response:** `204 No Content` (empty body)

**Response 404 Not Found:**
```json
{ "error": "Post not found" }
```

---

## Data Model

```js
{
  id: Number,        // Auto-generated, unique
  title: String,     // Required, non-empty
  content: String,   // Required, non-empty
  author: String,    // Optional, defaults to "Anonymous"
  createdAt: Date,   // Auto-set on creation
  updatedAt: Date    // Auto-updated on modification
}
```

---

## Time Spent

Approximately 2 hours.

---

## What I'd Improve With More Time

- **Switch to SQLite** for more robust data handling and querying
- **Add authentication** so only post authors can edit or delete their posts
- **Input sanitization** to prevent storing malformed or malicious data
- **Unit tests** using Jest to cover all endpoints and edge cases
- **Better ID generation** using UUID instead of increment to avoid ID conflicts after deletions
- **Rate limiting** to protect the API from abuse