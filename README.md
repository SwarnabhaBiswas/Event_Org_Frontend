# MERN Event Tickets

Full-stack MERN event ticketing app with admin-only signup, ticket CRUD, QR generation & scanning, dashboard stats, filters/sort/search, and present attendees tab.

## Quick Start

### 1) Backend
```bash
cd backend
cp .env.example .env   # edit values
npm install
npm run dev            # or: npm start
```
Seed first admin:
```bash
node create-admin.js you@company.com StrongPass123!
```
Test login:
```bash
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d '{"email":"you@company.com","password":"StrongPass123!"}'
```

### 2) Frontend
```bash
cd ../frontend
npm install
npm run dev
```

Vite dev server proxies `/api` -> `http://localhost:5000`.

## Scripts
- Backend: `npm run dev` (nodemon), `npm start`, `npm run create-admin`
- Frontend: `npm run dev`, `npm run build`, `npm run preview`

## Notes
- JWT secret must be a strong random string in `backend/.env` (`JWT_SECRET`).
- First admin is created via the script; further admins via the app (protected route).
- Scanner expects QR value to be the **ticket _id**.
