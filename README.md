# 🧘‍♂️ Meditation App Backend

Welcome to the **Meditation Mobile App Backend**, a RESTful API built with **Node.js**, **Express**, and **MongoDB**. This backend powers the Meditation App by handling user authentication, managing meditation content, and securing user data.

---

## 📚 Table of Contents

1. [Overview](#overview)
2. [Tech Stack](#tech-stack)
3. [Project Structure](#project-structure)
4. [Setup Guide](#setup-guide)
5. [Environment Variables](#environment-variables)
6. [Scripts](#scripts)
7. [API Documentation](#api-documentation)
8. [Middleware](#middleware)
9. [Security Features](#security-features)
10. [Future Enhancements](#future-enhancements)
11. [Author](#author)

---

## <a name="overview">🔍 Overview</a>

This backend provides RESTful APIs for the Meditation App, including user authentication and meditation content sharing. It uses JWT tokens for secure user sessions and includes middleware for verifying protected routes.

---

## <a name="tech-stack">⚙️ Tech Stack</a>

- **Node.js** for server runtime
- **Express** for routing and middleware
- **MongoDB** with **Mongoose** for data persistence
- **JWT** for authentication
- **bcrypt.js** for password hashing

---

## <a name="project-structure">📂 Project Structure</a>

```
backend/
├── 📁 config
│   └── 📄 db.js
├── 📁 middleware
│   └── 📄 auth.js
├── 📁 models
│   └── 📄 User.js
├── 📁 routes
│   ├── 📄 authRoutes.js
│   └── 📄 meditationRoutes.js
├── 📝 README.md
├── 📄 index.js
├── ⚙️ package-lock.json
└── ⚙️ package.json
```

### Directory Breakdown

- `config/` → Database configuration
- `middleware/` → Middlewares (JWT validation)
- `models/` → Mongoose models (User schema)
- `routes/` → Application routes
- `index.js` → App entry point

---

## <a name="setup-guide">🛠️ Setup Guide</a>

### Prerequisites

- Node.js (v16+ recommended)
- MongoDB database (local or cloud)

### Installation

```bash
cd backend
npm install
```

### Running the Server

```bash
npm start
```

The server will run on: `http://localhost:5000`

---

## <a name="environment-variables">🔐 Environment Variables</a>

Create a `.env` file in the root of the `backend/` directory and add the following:

```
MONGO_URI=<your_mongodb_connection_string>
JWT_SECRET=<your_jwt_secret>
PORT=5000
```

Ensure you do **not** commit `.env` to your version control.

---

## <a name="scripts">🧾 Scripts</a>

| Script        | Description                                  |
| ------------- | -------------------------------------------- |
| `npm start`   | Starts the server using node                 |
| `npm run dev` | Starts the server with nodemon (auto reload) |

To enable nodemon:

```bash
npm install -g nodemon
```

---

## <a name="api-documentation">📡 API Documentation</a>

Base URL: `http://localhost:5000/api`

---

### 🧑‍💻 Auth Routes

#### 📌 POST `/auth/signup`

Create a new user.

**Request Body:**

```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "_id": "654afae82d6a993f3a423cfa",
  "name": "John Doe",
  "email": "john@example.com",
  "token": "<jwt_token>"
}
```

---

#### 📌 POST `/auth/login`

Authenticate and log in a user.

**Request Body:**

```json
{
  "email": "john@example.com",
  "password": "password123"
}
```

**Response:**

```json
{
  "_id": "654afae82d6a993f3a423cfa",
  "name": "John Doe",
  "token": "<jwt_token>"
}
```

---

### 🧘 Meditation Routes

#### 📌 GET `/meditations`

Get all meditation sessions (Protected route)

**Headers:**

```
Authorization: Bearer <jwt_token>
```

**Response:**

```json
[
  {
    "id": "1",
    "title": "Relax by the River",
    "duration": "5 min",
    "audio": "river.mp3",
    "image": "river.webp"
  },
  ...
]
```

---

## <a name="middleware">🧱 Middleware</a>

### `auth.js`

Used to protect API routes.

**Functionality:**

- Checks for a valid JWT token in request headers
- Adds user info to `req.user` if valid

---

## <a name="security-features">🔒 Security Features</a>

- Passwords hashed with **bcrypt.js**
- JWT authentication for session management
- CORS protection for production

---

## <a name="future-enhancements">🚀 Future Enhancements</a>

- Add refresh tokens
- Include endpoints for user profile and preferences
- Expand meditation dataset with MongoDB models

---

## <a name="author">👨‍💻 Author</a>

Built with ❤️ by **Satinder Singh Sall**

Find more projects on: [https://satinder-portfolio.vercel.app/](https://satinder-portfolio.vercel.app/)

Contact: [satindersinghsall111@gmail.com](mailto:satindersinghsall111@gmail.com)
