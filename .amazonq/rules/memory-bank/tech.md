# Technology Stack

## Programming Languages

### Frontend (Customer Platform)
- **TypeScript 5.2.2**: Primary language for type-safe React development
- **JavaScript (JSX/TSX)**: React component syntax
- **CSS**: Styling via Tailwind utility classes

### Admin Panel
- **JavaScript (ES Modules)**: React 19 with modern JS features
- **JSX**: React component syntax
- **CSS**: Tailwind CSS 4 utility classes

### Backend
- **JavaScript (ES Modules)**: Node.js with ES module syntax
- **JSON**: Configuration and data exchange

## Frontend Technologies

### Core Framework (Customer Platform)
- **React 18.2.0**: UI library with hooks and functional components
- **React DOM 18.2.0**: React rendering for web
- **React Router DOM 6.20.1**: Client-side routing and navigation

### State Management
- **Zustand 4.4.7**: Lightweight global state management
- **React Hooks**: useState, useEffect, useContext for local state

### UI & Styling
- **Tailwind CSS 3.3.6**: Utility-first CSS framework
- **PostCSS 8.4.32**: CSS processing and autoprefixing
- **Autoprefixer 10.4.16**: Automatic vendor prefixing
- **Framer Motion 10.18.0**: Animation library for smooth transitions
- **Lucide React 0.294.0**: Modern icon library

### HTTP & Data Fetching
- **Axios 1.13.5**: Promise-based HTTP client for API requests

### Integrations
- **@supabase/supabase-js 2.95.3**: Supabase client for backend alternative
- **@emailjs/browser 4.4.1**: Email service integration

## Admin Panel Technologies

### Core Framework
- **React 19.2.0**: Latest React version with new features
- **React DOM 19.2.0**: React rendering
- **React Router DOM 7.13.0**: Latest routing library

### UI & Styling
- **Tailwind CSS 4.1.18**: Latest Tailwind with new features
- **@tailwindcss/postcss 4.1.18**: PostCSS integration
- **PostCSS 8.5.6**: CSS processing
- **Autoprefixer 10.4.24**: Vendor prefixing
- **Lucide React 0.563.0**: Icon library

### HTTP Client
- **Axios 1.13.4**: API communication

## Backend Technologies

### Runtime & Framework
- **Node.js**: JavaScript runtime (ES Modules enabled)
- **Express 4.18.2**: Web application framework

### Database
- **MongoDB**: NoSQL document database
- **Mongoose 8.0.3**: MongoDB object modeling and schema validation

### Authentication & Security
- **JSON Web Token (jsonwebtoken) 9.0.2**: JWT token generation and verification
- **bcryptjs 2.4.3**: Password hashing and comparison

### Middleware & Utilities
- **CORS 2.8.5**: Cross-origin resource sharing
- **dotenv 16.3.1**: Environment variable management

## Development Tools

### Build Tools
- **Vite 5.0.8** (Frontend): Fast build tool and dev server
- **Vite 7.2.4** (Admin): Latest Vite version
- **@vitejs/plugin-react 4.2.1** (Frontend): React plugin for Vite
- **@vitejs/plugin-react 5.1.1** (Admin): Latest React plugin

### TypeScript (Frontend)
- **TypeScript 5.2.2**: TypeScript compiler
- **@types/react 18.2.43**: React type definitions
- **@types/react-dom 18.2.17**: React DOM type definitions

### Linting & Code Quality

#### Frontend
- **ESLint 8.55.0**: JavaScript/TypeScript linter
- **@typescript-eslint/eslint-plugin 6.14.0**: TypeScript ESLint rules
- **@typescript-eslint/parser 6.14.0**: TypeScript parser for ESLint
- **eslint-plugin-react-hooks 4.6.0**: React hooks linting rules
- **eslint-plugin-react-refresh 0.4.5**: React refresh linting

#### Admin
- **ESLint 9.39.1**: Latest ESLint version
- **@eslint/js 9.39.1**: ESLint JavaScript configs
- **eslint-plugin-react-hooks 7.0.1**: React hooks rules
- **eslint-plugin-react-refresh 0.4.24**: React refresh rules
- **globals 16.5.0**: Global variables definitions

## Development Commands

### Frontend (Customer Platform)
```bash
# Install dependencies
npm install

# Start development server (http://localhost:5173)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Admin Panel
```bash
# Navigate to admin directory
cd admin

# Install dependencies
npm install

# Start development server (http://localhost:5174)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Run linter
npm run lint
```

### Backend
```bash
# Navigate to backend directory
cd backend

# Install dependencies
npm install

# Start development server (http://localhost:5000)
npm run dev

# Start production server
npm start

# Seed database with initial products
npm run seed

# Create admin user
node scripts/createAdmin.js

# Reset admin password
node scripts/resetAdmin.js
```

### Full Stack Development
```bash
# Start all services (Windows)
START_ALL.bat

# Or manually start each service in separate terminals:
# Terminal 1: npm run dev
# Terminal 2: cd admin && npm run dev
# Terminal 3: cd backend && npm run dev
```

## Environment Configuration

### Frontend (.env)
```
VITE_API_URL=http://localhost:5000/api
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_key
VITE_EMAILJS_SERVICE_ID=your_service_id
VITE_EMAILJS_TEMPLATE_ID=your_template_id
VITE_EMAILJS_PUBLIC_KEY=your_public_key
```

### Admin (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

### Backend (.env)
```
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/dbname
JWT_SECRET=your_jwt_secret_key
NODE_ENV=development
```

## Package Management

### Package Manager
- **npm**: Default package manager for all three applications

### Version Control
- **Git**: Source control with .gitignore for node_modules, .env files, and build outputs

## Deployment Platforms

### Frontend & Admin
- **Vercel**: Recommended for static site deployment
- **Netlify**: Alternative static hosting
- **Build Output**: `dist/` directory

### Backend
- **Vercel**: Serverless functions deployment
- **MongoDB Atlas**: Cloud database hosting
- **Environment Variables**: Configured in platform dashboard

## Browser Support

### Target Browsers
- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Mobile)

### Polyfills
- Vite automatically includes necessary polyfills
- ES2020+ features supported

## Performance Optimizations

### Build Optimizations
- **Tree Shaking**: Remove unused code
- **Code Splitting**: Lazy load routes and components
- **Minification**: Compress JavaScript and CSS
- **Asset Optimization**: Image compression and lazy loading

### Runtime Optimizations
- **React.memo**: Prevent unnecessary re-renders
- **Lazy Loading**: Dynamic imports for routes
- **Debouncing**: Search and filter operations
- **Caching**: Browser caching for static assets

## Testing & Quality

### Code Quality Tools
- ESLint for code linting
- TypeScript for type checking
- Prettier (recommended for formatting)

### Testing (Not Currently Implemented)
- Jest (recommended for unit tests)
- React Testing Library (recommended for component tests)
- Cypress (recommended for E2E tests)

## API Documentation

### REST API Endpoints
- **Products**: GET, POST, PUT, DELETE /api/products
- **Orders**: GET, POST, PUT /api/orders
- **Auth**: POST /api/auth/login, /api/auth/register

### API Documentation Files
- `backend/API_DOCUMENTATION.md`: Complete API reference
- `backend/GreenLight_API.postman_collection.json`: Postman collection
