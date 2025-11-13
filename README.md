# RealtyLedger Prototype (Monorepo)

## What this contains
- `backend/` — Express API server using Prisma + SQLite (dev)
- `frontend/` — React (Vite) + Tailwind UI

## Quick start (Linux / macOS / WSL)
1. Install Yarn if you don't have it: `npm install -g yarn`
2. From the repo root: `yarn` (this installs all deps for both workspaces)
3. Generate Prisma client and run migrations & seed:
   - `cd backend`
   - `npx prisma generate`
   - `npx prisma migrate dev --name init`
   - `node prisma/seed.js`
   - go back to root: `cd ..`
4. Run the monorepo dev servers:
   - `yarn dev`
   - Backend: http://localhost:5000
   - Frontend: http://localhost:5173

If you prefer to run individually:
- `cd backend && yarn dev`
- `cd frontend && yarn dev`

Notes:
- The backend runs on port **5000**.
- The frontend is a Vite app on port **5173** which proxies `/api` to the backend.

Enjoy!