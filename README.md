## KGEC Robotics Society Website

Monorepo containing frontend (Vite + React + TailwindCSS + Framer Motion + Three.js/Lottie) and backend (Express + JWT + MongoDB) for the KGEC Robotics Society.

### Tech Stack
- Frontend: React, Vite, TypeScript, TailwindCSS, Framer Motion, Three.js, Lottie
- Backend: Node.js, Express.js, TypeScript, MongoDB (Mongoose), JWT
- Hosting: Frontend (Vercel/Netlify), Backend (Render/Heroku)

### Getting Started

1) Install dependencies
```bash
cd frontend && npm install
cd ../backend && npm install
```

2) Environment variables
- Copy `backend/.env.example` to `backend/.env` and fill values
- Copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_BASE_URL`

3) Run locally
```bash
# Terminal 1
cd backend
npm run dev

# Terminal 2
cd frontend
npm run dev
```

### Environment Samples
Backend `.env.example`:
```
PORT=4000
MONGODB_URI=mongodb+srv://<user>:<pass>@cluster0.xxxxx.mongodb.net/kgec_robotics
JWT_SECRET=replace-with-strong-secret
CLIENT_ORIGIN=http://localhost:5173
```

Frontend `.env.example`:
```
VITE_API_BASE_URL=http://localhost:4000/api
```

### Project Structure
```
frontend/     # Vite React app with Tailwind + motion + 3D placeholders
backend/      # Express API with JWT auth and CRUD for users/projects/events
```

### Notes
- ShadCN/UI: base styles ready via Tailwind tokens; component library can be expanded with shadcn generator later.
- 3D/Lottie: placeholders wired; replace sample assets and expand interactions as needed.


