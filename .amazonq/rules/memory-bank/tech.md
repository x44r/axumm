# Technology Stack

## Frontend
- **React 18.2.0** + TypeScript 5.2.2
- **Tailwind CSS 3.3.6**
- **Zustand 4.4.7** — global state (cart, language, dark mode)
- **React Router DOM 6.20.1**
- **Supabase JS 2.95.3** — backend (products & orders)
- **Lucide React 0.294.0** — icons
- **Framer Motion 10.18.0** — animations
- **Vite 5.0.8** — build tool

## Admin
- React 19, Vite 7, Tailwind CSS 4, Axios

## Backend
- Node.js, Express 4, MongoDB, Mongoose, JWT, bcryptjs

## Deployment
- **Frontend**: Vercel (`frontend/vercel.json` handles SPA routing)
- **Backend**: Vercel serverless (`backend/vercel.json`)
- **Database**: Supabase (PostgreSQL) for frontend, MongoDB Atlas for backend/admin

## Dev Commands
```bash
# Frontend
cd frontend && npm run dev

# Admin
cd admin && npm run dev

# Backend
cd backend && npm run dev
```
