# 🏛️ Axum Artifact Gallery

A modern, bilingual (English/Amharic) cultural artifact marketplace built with React, TypeScript, Tailwind CSS, and Supabase.

## ✨ Features

- **Artifact Browsing** - Browse authenticated Ethiopian and East African cultural artifacts
- **Bilingual Support** - Full English & Amharic interface with language switcher
- **Dark Mode** - Toggle between light and dark themes
- **Smart Filters** - Filter by category, region, condition, and price
- **Shopping Cart** - Slide-in cart with quantity management and checkout
- **Authentication** - Supabase-powered backend for products and orders

## 🛠️ Tech Stack

- **Frontend**: React 18 + TypeScript
- **Styling**: Tailwind CSS
- **State Management**: Zustand
- **Backend**: Supabase (PostgreSQL)
- **Build Tool**: Vite
- **Icons**: Lucide React

## 📁 Project Structure

```
frontend/
├── src/
│   ├── components/        # UI components (Navbar, Cart, Artifact cards)
│   ├── data/              # Static artifact data and categories
│   ├── lib/               # Supabase client
│   ├── services/          # API service layer
│   ├── store/             # Zustand global state
│   ├── types/             # TypeScript types
│   └── App.tsx            # Main app
admin/                     # Admin dashboard
backend/                   # Express REST API
```

## 🚀 Quick Start

```bash
npm install
npm run dev
```

## 🔧 Environment Variables

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

## 🚀 Deployment

Deployed on Vercel. Set environment variables in Vercel dashboard under **Settings → Environment Variables**.

## 📄 License

© 2026 Axum Artifact Gallery. All rights reserved.
