# Health Record Management System

Full-stack Health Record Management System with JWT auth, RBAC, patient management, appointments, medical records, and role-based dashboards.

## Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- DB: MySQL (Prisma ORM)
- Auth: JWT + Role-based access (admin, doctor, receptionist, patient)

## Prerequisites
- Node.js (LTS, recommended v20+) and npm
- MySQL Server (v8+ recommended)
- Git (optional, for cloning)

Not required for this project:
- Java/JDK

## Installation
1. Install Node.js from `https://nodejs.org/`.
2. Install MySQL Community Server (or XAMPP/WAMP MySQL).
3. Ensure MySQL is running on `localhost:3306`.
4. Verify:
```bash
node -v
npm -v
```

## Run Locally (Windows PowerShell)
1. Create database in MySQL:
```sql
CREATE DATABASE health_records;
```

2. Backend setup and run:
```powershell
cd backend
Copy-Item .env.example .env
# Edit .env and set DATABASE_URL with real MySQL credentials
# Example:
# DATABASE_URL="mysql://root:Root%4012345@localhost:3306/health_records"

npm install
npm run prisma:generate
npx prisma db push
npm run seed
npm run dev
```

3. Frontend setup and run (new terminal):
```powershell
cd frontend
Copy-Item .env.example .env
npm install
npm run dev
```

4. Open:
- Frontend: `http://localhost:5173`
- Backend health: `http://localhost:5000/api/health`

## Seed Logins
- `admin@health.local` / `Password123!`
- `doctor@health.local` / `Password123!`
- `reception@health.local` / `Password123!`
- `patient@health.local` / `Password123!`

## Common Issues
- `P1000 Authentication failed`:
  - MySQL credentials in `backend/.env` are wrong.
  - URL-encode special characters in password (`@` -> `%40`).
- `table user/medicalrecord does not exist`:
  - Run `npx prisma db push` before `npm run seed`.
- `npm not recognized`:
  - Install/reinstall Node.js and reopen terminal.

## Deployment
- Backend: Render (`backend/`)
- Frontend: Vercel (`frontend/`)
- Set env vars from example files.

