# Kindred Jobs — Job Portal Management System (MERN)

A full-stack Job Portal Management System built with **MongoDB, Express, React (Vite), and Node.js**, designed with a minimalistic, human-friendly aesthetic.

## Project Structure

```
task-1-job-portal/
├── server/                 # Express + Mongoose REST API
│   ├── src/
│   │   ├── config/         # Database connection (MONGO_URI + dev in-memory fallback)
│   │   ├── controllers/    # Auth, Job, and Application handlers
│   │   ├── middleware/     # JWT auth, role guard, Zod validation, error handler
│   │   ├── models/         # User, Job, Application schemas & indexes
│   │   ├── routes/         # /api/auth, /api/jobs, /api/applications
│   │   ├── seed/           # 15 sample jobs + demo user & admin accounts
│   │   ├── utils/          # AppError & asyncHandler
│   │   ├── validators/     # Zod request schemas
│   │   ├── app.js          # Express app configuration
│   │   └── server.js       # Entrypoint
│   ├── .env.example
│   └── package.json
├── client/                 # React + Vite frontend
│   ├── src/
│   │   ├── api/            # Axios instance with JWT interceptor
│   │   ├── components/     # Navbar, JobCard, ConfirmDialog, HumanoidGuide, etc.
│   │   ├── context/        # AuthContext (JWT session & role state)
│   │   ├── pages/          # Home, Jobs, JobDetails, MyApplications, Auth, AdminDashboard
│   │   ├── App.jsx
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Prerequisites

- **Node.js** v18+ (tested with v24.11.0)
- **npm** v9+
- **MongoDB** (local `mongod` or MongoDB Atlas URI).  
  *Note:* For zero-setup local testing, `server/.env` has `USE_IN_MEMORY_DB=true` enabled by default, which boots an in-memory MongoDB instance and seeds 15 sample jobs automatically on startup. Set `USE_IN_MEMORY_DB=false` and provide your `MONGO_URI` to use a persistent MongoDB database.

## Setup Instructions

### 1. Backend Setup

```bash
cd task-1-job-portal/server
npm install
cp .env.example .env
```

Edit `.env` if you are connecting to a local or Atlas MongoDB instance:

```env
PORT=5001
MONGO_URI=mongodb://127.0.0.1:27017/job_portal
JWT_SECRET=your_random_secret_key
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
USE_IN_MEMORY_DB=false
```

To seed a persistent MongoDB database with 15 sample jobs and demo accounts:

```bash
npm run seed
```

Start the backend server:

```bash
npm run dev
```

### 2. Frontend Setup

In a new terminal:

```bash
cd task-1-job-portal/client
npm install
npm run dev
```

The frontend runs on `http://localhost:5173` and proxies `/api` requests to `http://localhost:5001`.

## Demo Credentials

- **User:** `alex@kindred.jobs` / `Password123!`
- **Admin:** `admin@kindred.jobs` / `Password123!`

## API Endpoints

| Method | Endpoint | Access | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Public | Register a new `"user"` account |
| POST | `/api/auth/login` | Public | Login and receive JWT |
| GET | `/api/auth/me` | Authenticated | Get current user profile |
| GET | `/api/jobs` | Public | List jobs (`?search=&location=&type=&page=&limit=`) |
| GET | `/api/jobs/:id` | Public | Get single job details |
| POST | `/api/jobs` | Admin | Create a job posting |
| DELETE | `/api/jobs/:id` | Admin | Delete a job posting |
| POST | `/api/jobs/:id/apply` | Authenticated | Apply to a job (unique per user + job) |
| GET | `/api/applications/me` | Authenticated | List current user's applications |
| DELETE | `/api/applications/:id` | Owner | Withdraw an application |
