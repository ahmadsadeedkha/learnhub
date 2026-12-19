# LearnHub

LearnHub is a MERN learning management system for students, instructors, and administrators. Students can browse courses, enroll, and track their progress. Instructors can publish courses and lessons. Administrators can review users, courses, and platform totals.

## Project structure

```text
learnhub/
├── backend/
│   ├── config/          # MongoDB connection
│   ├── controllers/     # Request handlers
│   ├── middleware/      # JWT authorization and errors
│   ├── models/          # User, Course, Enrollment
│   ├── routes/          # REST endpoints
│   ├── scripts/         # Admin account setup
│   └── server.js
└── frontend/
    └── src/
        ├── components/
        ├── context/
        ├── pages/
        ├── services/
        └── App.jsx
```

## Requirements

- Node.js 20.19 or newer and npm
- MongoDB locally, or a MongoDB Atlas connection string

## Setup and run locally

1. Copy `backend/.env.example` to `backend/.env`.
2. Set `MONGODB_URI` to your MongoDB connection string and replace `JWT_SECRET` with a long, random value. Keep `.env` private; it is ignored by git.
3. From the repository root, install the workspaces and start both apps:

   ```sh
   npm install
   npm run dev
   ```

4. Open the Vite URL printed in the terminal (normally `http://localhost:5173`). The API runs on `http://localhost:5000`.

To create the first administrator, set `ADMIN_NAME`, `ADMIN_EMAIL`, and a strong `ADMIN_PASSWORD` (at least 12 characters) in `backend/.env`, then run once:

```sh
npm run seed:admin -w backend
```

Public registration supports student and instructor accounts; admin accounts must be created with this seed command. Do not expose admin seed credentials in a deployed client.

## API overview

The app uses `/api`-prefixed endpoints. For compatibility with the assignment's unprefixed examples, the API also exposes aliases such as `/courses`, `/register`, and `/login`.

| Method | Path | Access | Purpose |
|---|---|---|---|
| GET | `/health` | Public | API health check |
| POST | `/auth/register` | Public | Create student or instructor account |
| POST | `/auth/login` | Public | Return JWT and user profile |
| GET | `/auth/me` | Signed in | Verify current account |
| GET | `/courses` | Public | List/search/filter courses |
| GET | `/courses/:id` | Public | Read one course |
| POST | `/courses` | Instructor, admin | Create a course |
| PUT | `/courses/:id` | Course instructor, admin | Update a course |
| DELETE | `/courses/:id` | Course instructor, admin | Delete a course |
| POST | `/courses/:id/lessons` | Course instructor, admin | Add lesson metadata/link |
| POST | `/enroll` | Student | Enroll using `{ "courseId": "..." }` |
| GET | `/my-courses` | Student | List enrollments and progress |
| PATCH | `/enrollments/:id/progress` | Enrolled student | Set progress from 0 to 100 |
| GET | `/admin/users` | Admin | List users |
| PATCH | `/admin/users/:id/role` | Admin | Update a member's role |
| GET | `/admin/analytics` | Admin | Read user/course/enrollment totals |

For protected API requests send `Authorization: Bearer <token>`. Passwords are hashed with bcrypt; the JWT secret is read from the backend environment.

## Build and deployment

Run `npm run build` at the repository root to create the production frontend in `frontend/dist`. Deploy the frontend and backend as separate services, configure the frontend build variable `VITE_API_URL` to the deployed API base URL (including `/api`), and set `MONGODB_URI`, `JWT_SECRET`, `JWT_EXPIRES_IN`, `CLIENT_URL`, and `PORT` in the backend environment. Set `CLIENT_URL` to the exact deployed frontend origin. Run `npm run start -w backend` to start the API.

Before deploying, use a unique strong JWT secret, restrict MongoDB network access, use HTTPS, and never commit `.env` files. This project stores JWTs in browser local storage for this course demonstration; a production system should consider secure, httpOnly cookie-based sessions and additional operational protections.

## Evidence for project submission

Capture genuine screenshots after starting the application and connecting it to a populated MongoDB database:

- Project tree in the editor
- Home, course listing, course detail, login, and register pages in the browser
- Student dashboard after enrollment, instructor course/lesson management, and admin dashboard
- The redirect/denied behaviour for a protected dashboard while signed out or signed in with the wrong role
- Backend startup terminal and successful `GET /api/health`
- API requests/responses for registration, login, course CRUD, and enrollment in Postman or an equivalent API client
- The successful `npm run build` output and the deployed URL, if deployment is completed

Use your own test accounts and screenshots; do not include passwords, JWTs, or database credentials in the report. The repository does not include fabricated evidence or a live deployment.
