# 🚀 GreenLight Mini Market - Backend API

Production-ready REST API with MongoDB, JWT authentication, and role-based access control for the GreenLight Mini Market platform.

## ⚡ Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start MongoDB
mongod

# 3. Seed database (creates admin + sample products)
npm run seed

# 4. Start server
npm run dev
```

**Server:** http://localhost:5000  
**Default Admin:** username: `admin`, password: `admin123`

---

## ✨ Features

### 🔐 Authentication & Security
- JWT-based authentication with 7-day expiration
- Bcrypt password hashing (10 salt rounds)
- Protected admin routes
- CORS configuration
- Input validation middleware
- Environment variable management

### 📦 Product Management
- Create, read, update, delete products
- Bilingual support (English/Amharic)
- Stock management
- Offer/discount pricing
- Category filtering
- Pagination support

### 📋 Order Management
- Customer order creation
- Order status tracking (pending, confirmed, delivered, cancelled)
- Stock validation on order
- Automatic stock deduction
- Order history for admin

### 🌐 Live Updates
- RESTful API structure
- Real-time data synchronization
- Public endpoints for frontend
- Admin-only protected endpoints

---

## 📁 Project Structure

```
backend/
├── config/
│   └── db.js                    # MongoDB connection
├── controllers/
│   ├── authController.js        # Authentication logic
│   ├── productController.js     # Product CRUD operations
│   └── orderController.js       # Order management
├── middleware/
│   ├── auth.js                  # JWT verification
│   └── validation.js            # Input validation
├── models/
│   ├── Admin.js                 # Admin schema
│   ├── Product.js               # Product schema (bilingual)
│   └── Order.js                 # Order schema
├── routes/
│   ├── auth.js                  # Authentication routes
│   ├── products.js              # Product routes
│   └── orders.js                # Order routes
├── .env                         # Environment variables
├── server.js                    # Main server file
├── seed.js                      # Database seeding
└── package.json                 # Dependencies
```

---

## 🔌 API Endpoints

### Public Endpoints
```
GET    /api/health              # Health check
GET    /api/products            # Get all products (paginated)
GET    /api/products/:id        # Get single product
POST   /api/orders              # Create order
POST   /api/auth/login          # Admin login
```

### Protected Endpoints (Admin Only)
```
GET    /api/auth/verify         # Verify JWT token
POST   /api/products            # Create product
PUT    /api/products/:id        # Update product
DELETE /api/products/:id        # Delete product
GET    /api/orders              # Get all orders
GET    /api/orders/:id          # Get single order
PATCH  /api/orders/:id/status   # Update order status
```

---

## 🔐 Authentication

### 1. Login
```bash
POST /api/auth/login
Content-Type: application/json

{
  "username": "admin",
  "password": "admin123"
}
```

**Response:**
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
  "admin": {
    "id": "507f1f77bcf86cd799439011",
    "username": "admin",
    "role": "admin"
  }
}
```

### 2. Use Token
Add to Authorization header for protected routes:
```
Authorization: Bearer <your-jwt-token>
```

---

## 📊 Database Schemas

### Product
```javascript
{
  name: { en: String, am: String },  // Bilingual names
  price: Number,                      // Product price
  category: String,                   // Category ID
  stock: Number,                      // Available quantity
  image: String,                      // Image URL
  isOffer: Boolean,                   // Is on offer?
  offerPrice: Number,                 // Discounted price
  description: { en: String, am: String },
  createdAt: Date,
  updatedAt: Date
}
```

### Admin
```javascript
{
  username: String (unique),
  password: String (hashed),
  role: String (default: 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

### Order
```javascript
{
  customerName: String,
  customerPhone: String,
  customerAddress: String,
  items: [{
    productId: ObjectId,
    name: String,
    quantity: Number,
    price: Number
  }],
  total: Number,
  paymentMethod: String,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🛠️ Environment Variables

Create `.env` file:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/greenlight-market
JWT_SECRET=your-super-secret-jwt-key-change-this
FRONTEND_URL=http://localhost:5173
```

---

## 🧪 Testing

### Using cURL
```bash
# Health check
curl http://localhost:5000/api/health

# Get products
curl http://localhost:5000/api/products

# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"admin123"}'

# Create product (with token)
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer <TOKEN>" \
  -H "Content-Type: application/json" \
  -d '{"name":{"en":"Apple","am":"ፖም"},"price":30,"category":"fruits","stock":50,"image":"/apple.jpg"}'
```

### Using Postman
Import `GreenLight_API.postman_collection.json` for complete API testing.

---

## 🚀 Deployment

### MongoDB Atlas (Cloud Database)
1. Create free cluster at [mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)
2. Get connection string
3. Update `MONGODB_URI` in `.env`

### Deploy to Vercel
```bash
npm i -g vercel
vercel --prod
```

### Deploy to Railway/Render
1. Connect GitHub repository
2. Set environment variables
3. Deploy automatically

### Production Checklist
- [ ] Use MongoDB Atlas
- [ ] Generate strong JWT_SECRET (32+ chars)
- [ ] Enable HTTPS
- [ ] Remove `/api/auth/create-admin` endpoint
- [ ] Set `NODE_ENV=production`
- [ ] Configure CORS for production domain
- [ ] Add rate limiting
- [ ] Enable compression

---

## 📚 Documentation

- **[QUICKSTART.md](QUICKSTART.md)** - Get started in 3 steps
- **[API_DOCUMENTATION.md](API_DOCUMENTATION.md)** - Complete API reference
- **[BACKEND_SUMMARY.md](BACKEND_SUMMARY.md)** - Full feature overview
- **[GreenLight_API.postman_collection.json](GreenLight_API.postman_collection.json)** - Postman collection

---

## 🔒 Security Features

✅ Password hashing with bcrypt  
✅ JWT token authentication  
✅ Protected admin routes  
✅ Input validation  
✅ Error handling  
✅ CORS protection  
✅ Environment variables  
✅ Stock validation  

---

## 🌐 Frontend Integration

```javascript
// Example API client
const API_URL = 'http://localhost:5000/api';

// Get products
const products = await fetch(`${API_URL}/products`).then(r => r.json());

// Create order
const order = await fetch(`${API_URL}/orders`, {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify(orderData)
}).then(r => r.json());

// Admin: Create product
const product = await fetch(`${API_URL}/products`, {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
    'Authorization': `Bearer ${token}`
  },
  body: JSON.stringify(productData)
}).then(r => r.json());
```

---

## 📦 Dependencies

```json
{
  "express": "^4.18.2",      // Web framework
  "mongoose": "^8.0.3",      // MongoDB ODM
  "bcryptjs": "^2.4.3",      // Password hashing
  "jsonwebtoken": "^9.0.2",  // JWT authentication
  "cors": "^2.8.5",          // CORS middleware
  "dotenv": "^16.3.1"        // Environment variables
}
```

---

## 🎯 What's Included

✅ Complete authentication system  
✅ Product CRUD operations  
✅ Order management  
✅ Bilingual support (EN/AM)  
✅ Stock management  
✅ Pagination  
✅ Input validation  
✅ Error handling  
✅ Security best practices  
✅ Clean code structure  
✅ Production-ready  
✅ Easy to deploy  
✅ Well documented  

---

## 📞 Support

**Issues?**
- Ensure MongoDB is running
- Check `.env` configuration
- Verify JWT token format
- Review error messages in console

**Need Help?**
- Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md)
- Review [BACKEND_SUMMARY.md](BACKEND_SUMMARY.md)
- Test with Postman collection

---

## 📄 License

© 2026-2027 GreenLight Mini Market. All rights reserved.

---

**Built with ❤️ for the future of neighborhood shopping**

🌟 Production-Ready | 🔒 Secure | 📈 Scalable | 🚀 Easy to Deploy
