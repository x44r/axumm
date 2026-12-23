# Project Structure

## Workspace Organization

This is a **multi-package monorepo** with three main applications:

```
eliasweb/
├── src/                    # Frontend - Customer shopping platform
├── admin/                  # Admin panel - Store management dashboard
├── backend/                # Backend API - REST API with MongoDB
└── [config files]          # Root-level configuration
```

## Frontend (Customer Platform) - `/src`

### Directory Structure
```
src/
├── components/
│   ├── cart/              # Shopping cart components
│   ├── layout/            # Layout components (Navbar, Hero, Footer)
│   ├── product/           # Product display components
│   ├── ui/                # Reusable UI components
│   ├── BankPaymentPage.tsx
│   ├── CBEBirrPayment.tsx
│   ├── CustomerInfoForm.tsx
│   ├── OrderHistory.tsx
│   └── TelebirrPayment.tsx
├── data/
│   ├── products.ts        # Product catalog and categories
│   └── translations.ts    # Bilingual translations (EN/AM)
├── hooks/
│   └── useTranslation.ts  # Custom translation hook
├── lib/
│   └── supabase.ts        # Supabase client configuration
├── pages/
│   └── Shop.tsx           # Main shop page
├── services/
│   ├── api.ts             # API client for backend
│   ├── emailService.ts    # Email integration
│   └── notifications.ts   # Notification system
├── store/
│   └── index.ts           # Zustand global state management
├── types/
│   └── index.ts           # TypeScript type definitions
├── utils/                 # Utility functions
├── App.tsx                # Main app component
├── main.tsx               # Application entry point
└── index.css              # Global styles
```

### Core Components

#### Layout Components (`components/layout/`)
- **Navbar**: Language switcher, cart counter, mobile menu, sticky navigation
- **Hero**: Animated background, bilingual hero text, CTA buttons
- **Footer**: Contact information, social links, business hours

#### Product Components (`components/product/`)
- **ProductCard**: Product display with hover effects, quantity selector, add to cart
- **ProductGrid**: Grid layout for product listings
- **ProductFilters**: Category and price filtering
- **ProductSearch**: Search functionality

#### Cart Components (`components/cart/`)
- **CartPanel**: Slide-in cart with item management
- **CartItem**: Individual cart item with quantity controls
- **CartSummary**: Order total and checkout button

#### Payment Components (Root of `components/`)
- **CustomerInfoForm**: Customer details collection
- **TelebirrPayment**: Telebirr payment integration
- **CBEBirrPayment**: CBE Birr payment integration
- **BankPaymentPage**: Bank transfer instructions
- **OrderHistory**: Customer order tracking

### State Management (`store/index.ts`)
Zustand store managing:
- Shopping cart state (items, quantities)
- Language preference (EN/AM)
- User session data
- Order history

### Data Layer (`data/`)
- **products.ts**: Static product catalog with bilingual names, categories, pricing
- **translations.ts**: Complete UI translations for English and Amharic

## Admin Panel - `/admin`

### Directory Structure
```
admin/
├── src/
│   ├── assets/            # Static assets
│   ├── components/        # Admin UI components
│   ├── context/           # React context providers
│   ├── pages/             # Admin pages (Dashboard, Products, Orders)
│   ├── services/          # API services
│   ├── App.jsx            # Main admin app
│   └── main.jsx           # Entry point
├── public/                # Public assets
└── [config files]         # Vite, Tailwind, ESLint configs
```

### Key Features
- **Dashboard**: Order statistics, product metrics, quick actions
- **Product Management**: CRUD operations with image uploads
- **Order Management**: Order list, status updates, customer details
- **Authentication**: Login system with JWT tokens
- **Inventory Control**: Stock management and alerts

## Backend API - `/backend`

### Directory Structure
```
backend/
├── config/
│   └── db.js              # MongoDB connection configuration
├── controllers/
│   ├── authController.js  # Authentication logic
│   ├── orderController.js # Order management logic
│   └── productController.js # Product CRUD logic
├── middleware/
│   ├── auth.js            # JWT authentication middleware
│   └── validation.js      # Request validation middleware
├── models/
│   ├── Admin.js           # Admin user schema
│   ├── Order.js           # Order schema
│   └── Product.js         # Product schema
├── routes/
│   ├── auth.js            # Authentication routes
│   ├── orders.js          # Order routes
│   └── products.js        # Product routes
├── scripts/
│   ├── createAdmin.js     # Admin user creation script
│   └── resetAdmin.js      # Admin password reset script
├── server.js              # Express server entry point
└── seedProducts.js        # Database seeding script
```

### API Architecture
- **RESTful Design**: Standard REST endpoints for resources
- **Authentication**: JWT-based auth with bcrypt password hashing
- **Validation**: Request validation middleware
- **Error Handling**: Centralized error handling
- **CORS**: Configured for frontend and admin origins

### Database Models
- **Product**: id, name (bilingual), price, category, stock, images, offers
- **Order**: customer info, items, total, status, payment method, timestamps
- **Admin**: username, email, password (hashed), role, timestamps

## Architectural Patterns

### Component Architecture
- **Functional Components**: All components use React functional components with hooks
- **Composition**: Small, reusable components composed into larger features
- **Props Drilling Avoidance**: Zustand for global state, context for scoped state
- **TypeScript**: Strong typing for props, state, and API responses

### State Management Strategy
- **Global State (Zustand)**: Cart, language, user session
- **Local State (useState)**: Component-specific UI state
- **Server State**: API data fetched and cached as needed
- **Persistent State**: localStorage for language preference and cart

### Routing Strategy
- **Frontend**: React Router for SPA navigation
- **Admin**: React Router for admin pages
- **Backend**: Express Router for API endpoints

### Data Flow
1. **Customer Flow**: Frontend → Backend API → MongoDB
2. **Admin Flow**: Admin Panel → Backend API → MongoDB
3. **WhatsApp Flow**: Frontend → WhatsApp API (direct)
4. **Email Flow**: Frontend → EmailJS → Email delivery

### Styling Architecture
- **Tailwind CSS**: Utility-first CSS framework
- **Custom Design System**: Defined in tailwind.config.js
- **Glassmorphism**: Backdrop blur and transparency effects
- **Responsive Design**: Mobile-first breakpoints
- **Theme**: Green gradient primary colors, glass effects

### Integration Points
- **WhatsApp**: Direct URL scheme for order messages
- **EmailJS**: Email notifications for orders
- **Supabase**: Optional backend alternative
- **Payment Gateways**: Telebirr, CBE Birr integrations

## Configuration Files

### Root Level
- **package.json**: Frontend dependencies and scripts
- **tsconfig.json**: TypeScript configuration
- **vite.config.ts**: Vite build configuration
- **tailwind.config.js**: Tailwind CSS customization
- **postcss.config.js**: PostCSS plugins

### Admin Level
- **admin/package.json**: Admin panel dependencies
- **admin/vite.config.js**: Admin Vite configuration
- **admin/tailwind.config.js**: Admin Tailwind config
- **admin/eslint.config.js**: ESLint rules

### Backend Level
- **backend/package.json**: Backend dependencies
- **backend/.env**: Environment variables (MongoDB, JWT secret)
- **backend/vercel.json**: Vercel deployment config

## Build & Deployment

### Development
- **Frontend**: `npm run dev` (Vite dev server on port 5173)
- **Admin**: `cd admin && npm run dev` (Vite dev server on port 5174)
- **Backend**: `cd backend && npm run dev` (Express server on port 5000)

### Production
- **Frontend**: Deployed to Vercel/Netlify (static build)
- **Admin**: Deployed to Vercel/Netlify (static build)
- **Backend**: Deployed to Vercel (serverless functions)

### Database
- **MongoDB Atlas**: Cloud-hosted MongoDB database
- **Seeding**: `npm run seed` to populate initial products
