# Project Structure

## Workspace Organization

```
axumm/
├── frontend/       # Customer-facing artifact gallery
├── admin/          # Admin dashboard
├── backend/        # Express REST API
└── README.md
```

## Frontend - `/frontend`

```
frontend/
├── src/
│   ├── components/
│   │   ├── artifact/      # ArtifactCard, ArtifactDetail, CartSidebar, CheckoutModal
│   │   └── ...
│   ├── data/
│   │   └── artifacts.ts   # Static artifact catalog and categories
│   ├── lib/
│   │   └── supabase.ts    # Supabase client
│   ├── services/
│   │   └── api.ts         # Supabase API calls
│   ├── store/
│   │   └── index.ts       # Zustand global state
│   ├── types/
│   │   └── index.ts       # TypeScript types
│   ├── App.tsx            # Main app (Navbar, Hero, Shop, About, Contact, Footer)
│   └── AppRouter.tsx      # React Router setup
├── .env                   # Supabase env vars
├── vercel.json            # Vercel SPA rewrite rules
└── package.json
```

## Admin - `/admin`
React dashboard for managing products and orders via the Express backend.

## Backend - `/backend`
Express REST API with MongoDB. Endpoints: `/api/products`, `/api/orders`, `/api/auth`.

## Environment Variables

### Frontend (`frontend/.env`)
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### Backend (`backend/.env`)
```
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_jwt_secret
```
