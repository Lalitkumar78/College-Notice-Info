# Greenfield College — Student Portal (MERN Stack)

A production-ready, full-stack college website that centralizes notices, course information, and results so students get accurate updates on time. Built with **MongoDB, Express.js, React (Vite), and Node.js**, styled with **Tailwind CSS**, and secured with **JWT authentication**.

---

## Tech Stack

| Layer          | Technology                          |
|----------------|--------------------------------------|
| Frontend       | React.js (Vite), Tailwind CSS, Axios, React Router |
| Backend        | Node.js, Express.js                 |
| Database       | MongoDB with Mongoose ODM           |
| Authentication | JWT (JSON Web Tokens) + bcrypt password hashing |
| Validation     | express-validator (backend), custom validation (frontend) |
| API Testing    | Postman                             |

---

## Features

- **Authentication** — Register, login, logout, persistent sessions via JWT (cookie + Bearer token support)
- **Role-based access control** — `student`, `faculty`, `admin` roles with different permissions
- **Notices module** — Full CRUD, category filters (general/exam/event/placement/holiday), search, pagination
- **Courses module** — Full CRUD, search by code/title, filter by semester/department, pagination
- **Results module** — Faculty/admin upload grades; students can only view their own results
- **Admin panel** — Manage users (create faculty/admin accounts, activate/deactivate, delete)
- **Form validation** — On both client (instant feedback) and server (authoritative, via express-validator)
- **Protected routes** — Frontend route guards + backend middleware guards
- **Consistent error/success handling** — Loading states, inline alerts, proper HTTP status codes
- **Responsive UI** — Works on mobile, tablet, and desktop

---

## Folder Structure

```
college-website/
├── backend/
│   ├── config/
│   │   └── db.js                # MongoDB connection
│   ├── controllers/              # Business logic per resource
│   │   ├── authController.js
│   │   ├── noticeController.js
│   │   ├── courseController.js
│   │   ├── resultController.js
│   │   └── userController.js
│   ├── middleware/
│   │   ├── auth.js               # JWT verification + role authorization
│   │   ├── errorHandler.js       # Centralized error handling
│   │   └── validateRequest.js    # express-validator result handler
│   ├── models/                   # Mongoose schemas
│   │   ├── User.js
│   │   ├── Notice.js
│   │   ├── Course.js
│   │   └── Result.js
│   ├── routes/                   # Express routers
│   │   ├── authRoutes.js
│   │   ├── noticeRoutes.js
│   │   ├── courseRoutes.js
│   │   ├── resultRoutes.js
│   │   └── userRoutes.js
│   ├── seed/
│   │   └── seedData.js           # Sample data seeder
│   ├── utils/
│   │   └── generateToken.js
│   ├── .env.example
│   ├── package.json
│   └── server.js                 # App entry point
│
├── frontend/
│   ├── public/
│   │   └── favicon.svg
│   ├── src/
│   │   ├── api/
│   │   │   ├── axios.js          # Axios instance + interceptors
│   │   │   └── services.js       # API call functions per resource
│   │   ├── components/           # Reusable UI components
│   │   ├── context/
│   │   │   └── AuthContext.jsx   # Global auth state
│   │   ├── pages/                # Route-level pages
│   │   ├── styles/
│   │   │   └── index.css         # Tailwind + design tokens
│   │   ├── App.jsx               # Routes
│   │   └── main.jsx              # React entry point
│   ├── .env.example
│   ├── index.html
│   ├── package.json
│   ├── postcss.config.js
│   ├── tailwind.config.js
│   └── vite.config.js
│
└── README.md
```

---

## Prerequisites

- **Node.js** v18 or higher — [nodejs.org](https://nodejs.org)
- **MongoDB** — either a local install ([mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)) or a free [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) cluster
- **npm** (comes with Node.js)
- **Postman** (optional, for API testing) — [postman.com/downloads](https://www.postman.com/downloads/)

---

## Step-by-Step Setup

### 1. Get the code onto your machine

Unzip the project, or if it's in a Git repo:

```bash
git clone <your-repo-url>
cd college-website
```

### 2. Set up the backend

```bash
cd backend
npm install
```

Create your environment file from the example:

```bash
cp .env.example .env
```

Open `.env` and set your values:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://127.0.0.1:27017/college_website
JWT_SECRET=replace_this_with_a_long_random_secret_key
JWT_EXPIRES_IN=7d
JWT_COOKIE_EXPIRES_DAYS=7
CLIENT_URL=http://localhost:5173
```

> If you're using MongoDB Atlas instead of a local database, replace `MONGO_URI` with your Atlas connection string (found under "Connect" → "Drivers" in the Atlas dashboard).

**(Optional but recommended) Seed sample data:**

```bash
npm run seed
```

This creates sample users, notices, courses, and results, and prints demo login credentials to your terminal.

**Start the backend server:**

```bash
npm run dev
```

You should see:
```
MongoDB connected: <host>
Server running in development mode on port 5000
```

Verify it's working by visiting `http://localhost:5000/api/health` in your browser — it should return a JSON success message.

### 3. Set up the frontend

Open a **new terminal window/tab**, then:

```bash
cd frontend
npm install
```

Create your environment file:

```bash
cp .env.example .env
```

The default value already points to the local backend:
```env
VITE_API_BASE_URL=http://localhost:5000/api
```

**Start the frontend dev server:**

```bash
npm run dev
```

Vite will print a local URL, typically `http://localhost:5173`. Open it in your browser.

### 4. Log in

If you ran the seed script, use one of these accounts:

| Role    | Email                        | Password    |
|---------|-------------------------------|-------------|
| Admin   | admin@college.edu             | admin123    |
| Faculty | sarah.mehta@college.edu       | faculty123  |
| Student | rohan.verma@college.edu       | student123  |

Or click **Sign up** to create your own student account.

---

## Running Both Servers Together (Quick Reference)

You need **two terminals** running at the same time:

```bash
# Terminal 1 - backend (from project root)
cd backend
npm run dev

# Terminal 2 - frontend (from project root)
cd frontend
npm run dev
```

Backend: `http://localhost:5000`
Frontend: `http://localhost:5173`

---

## API Endpoints Reference

Base URL: `http://localhost:5000/api`

### Auth
| Method | Endpoint          | Access  | Description             |
|--------|-------------------|---------|--------------------------|
| POST   | `/auth/register`  | Public  | Register a new student account |
| POST   | `/auth/login`     | Public  | Log in, receive JWT      |
| POST   | `/auth/logout`    | Private | Clear auth cookie        |
| GET    | `/auth/me`        | Private | Get current user profile |

### Notices
| Method | Endpoint         | Access                  | Description |
|--------|------------------|--------------------------|-------------|
| GET    | `/notices`       | Public                  | List notices (supports `page`, `limit`, `category`, `search`, `sort`) |
| GET    | `/notices/:id`   | Public                  | Get a single notice |
| POST   | `/notices`       | Faculty, Admin          | Create a notice |
| PUT    | `/notices/:id`   | Faculty (own), Admin    | Update a notice |
| DELETE | `/notices/:id`   | Faculty (own), Admin    | Delete a notice |

### Courses
| Method | Endpoint         | Access  | Description |
|--------|------------------|---------|-------------|
| GET    | `/courses`       | Public  | List courses (supports `page`, `limit`, `department`, `semester`, `search`) |
| GET    | `/courses/:id`   | Public  | Get a single course |
| POST   | `/courses`       | Admin   | Create a course |
| PUT    | `/courses/:id`   | Admin   | Update a course |
| DELETE | `/courses/:id`   | Admin   | Delete a course |

### Results
| Method | Endpoint        | Access                | Description |
|--------|-----------------|------------------------|-------------|
| GET    | `/results`      | Private (own for students) | List results (supports `page`, `limit`, `semester`, `student`) |
| GET    | `/results/:id`  | Private (own for students) | Get a single result |
| POST   | `/results`      | Faculty, Admin         | Upload a result |
| PUT    | `/results/:id`  | Faculty, Admin         | Update a result |
| DELETE | `/results/:id`  | Faculty, Admin         | Delete a result |

### Users (Admin only)
| Method | Endpoint       | Access | Description |
|--------|----------------|--------|-------------|
| GET    | `/users`       | Admin  | List users (supports `page`, `limit`, `role`, `search`) |
| GET    | `/users/:id`   | Admin  | Get a single user |
| POST   | `/users`       | Admin  | Create a faculty/admin/student account |
| PUT    | `/users/:id`   | Admin  | Update a user (e.g. activate/deactivate) |
| DELETE | `/users/:id`   | Admin  | Delete a user |

All private routes require a JWT, either as an `Authorization: Bearer <token>` header or an httpOnly `token` cookie set automatically at login.

---

## Testing the API with Postman

1. Import the base URL `http://localhost:5000/api` as a Postman environment variable (e.g. `{{baseUrl}}`).
2. Call `POST {{baseUrl}}/auth/login` with a JSON body:
   ```json
   { "email": "admin@college.edu", "password": "admin123" }
   ```
3. Copy the `token` from the response.
4. For subsequent requests, add header `Authorization: Bearer <token>`.
5. Test CRUD endpoints (e.g. `POST {{baseUrl}}/notices`) using that header.

---

## Environment Variables Summary

**backend/.env**
| Variable | Description |
|----------|--------------|
| `PORT` | Port the Express server runs on |
| `NODE_ENV` | `development` or `production` |
| `MONGO_URI` | MongoDB connection string |
| `JWT_SECRET` | Secret key used to sign JWTs — use a long random string |
| `JWT_EXPIRES_IN` | Token lifetime (e.g. `7d`) |
| `JWT_COOKIE_EXPIRES_DAYS` | Cookie expiry in days |
| `CLIENT_URL` | Frontend origin, used for CORS |

**frontend/.env**
| Variable | Description |
|----------|--------------|
| `VITE_API_BASE_URL` | Base URL of the backend API |

---

## Building for Production

**Backend:**
```bash
cd backend
npm start
```

**Frontend:**
```bash
cd frontend
npm run build
npm run preview   # to preview the production build locally
```
The build output goes to `frontend/dist/` — deploy this to any static host (Vercel, Netlify, Nginx, etc.), and deploy the backend to a Node host (Render, Railway, EC2, etc.), pointing `VITE_API_BASE_URL` to your deployed backend URL and `CLIENT_URL` to your deployed frontend URL.

---

## Design Notes

The UI uses a deep navy and muted gold palette (academic, seal-like) with a serif display face for headings and Inter for body text. Notices use a colored left-border "stamp" to indicate category at a glance (red = exam, gold = event, navy = general, etc.).

---

## License

This project is provided as a learning/reference implementation and may be freely modified for academic or personal use.
