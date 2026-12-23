# 🚀 GreenLight Market Backend API

Production-ready REST API with MongoDB, JWT authentication, and role-based access control.

## 📋 Table of Contents
- [Setup Instructions](#setup-instructions)
- [API Endpoints](#api-endpoints)
- [Authentication](#authentication)
- [Database Schema](#database-schema)
- [Security Features](#security-features)

---

## 🛠️ Setup Instructions

### 1. Install Dependencies
```bash
cd backend
npm install
```

### 2. Configure Environment Variables
Update `.env` file:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/greenlight-market
JWT_SECRET=your-super-secret-jwt-key-change-this
FRONTEND_URL=http://localhost:5173
```

### 3. Start MongoDB
```bash
# Local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
# Update MONGODB_URI with your Atlas connection string
```

### 4. Create Admin Account (First Time Only)
```bash
# Start server
npm run dev

# Create admin via API
curl -X POST http://localhost:5000/api/auth/create-admin \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"your-secure-password"}'
```

### 5. Start Server
```bash
npm run dev
```

Server runs on: `http://localhost:5000`

---

## 🔐 Authentication

### Login
**POST** `/api/auth/login`

Request:
```json
{
  "username": "admin",
  "password": "your-password"
}
```

Response:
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

### Verify Token
**GET** `/api/auth/verify`

Headers:
```
Authorization: Bearer <token>
```

### Protected Routes
All admin routes require JWT token in Authorization header:
```
Authorization: Bearer <your-jwt-token>
```

---

## 📡 API Endpoints

### Products (Public)

#### Get All Products
**GET** `/api/products`

Query Parameters:
- `page` (optional): Page number (default: 1)
- `limit` (optional): Items per page (default: 50)
- `category` (optional): Filter by category

Response:
```json
{
  "products": [...],
  "totalPages": 5,
  "currentPage": 1,
  "total": 250
}
```

#### Get Single Product
**GET** `/api/products/:id`

Response:
```json
{
  "_id": "507f1f77bcf86cd799439011",
  "name": {
    "en": "Fresh Bananas",
    "am": "ሙዝ"
  },
  "price": 25.00,
  "category": "fruits",
  "stock": 100,
  "image": "/images/banana.jpg",
  "isOffer": false,
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

---

### Products (Admin Only - Protected)

#### Create Product
**POST** `/api/products`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "name": {
    "en": "Fresh Bananas",
    "am": "ሙዝ"
  },
  "price": 25.00,
  "category": "fruits",
  "stock": 100,
  "image": "/images/banana.jpg",
  "isOffer": false,
  "offerPrice": 20.00,
  "description": {
    "en": "Fresh organic bananas",
    "am": "ትኩስ ኦርጋኒክ ሙዝ"
  }
}
```

#### Update Product
**PUT** `/api/products/:id`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request: (Same as Create Product)

#### Delete Product
**DELETE** `/api/products/:id`

Headers:
```
Authorization: Bearer <token>
```

Response:
```json
{
  "message": "Product deleted successfully"
}
```

---

### Orders

#### Create Order (Public)
**POST** `/api/orders`

Request:
```json
{
  "customerName": "John Doe",
  "customerPhone": "+251911123456",
  "customerAddress": "Bole, Addis Ababa",
  "items": [
    {
      "productId": "507f1f77bcf86cd799439011",
      "name": "Fresh Bananas",
      "quantity": 2,
      "price": 25.00
    }
  ],
  "total": 50.00,
  "paymentMethod": "whatsapp"
}
```

Response:
```json
{
  "_id": "507f1f77bcf86cd799439012",
  "customerName": "John Doe",
  "status": "pending",
  "createdAt": "2024-01-15T10:30:00.000Z"
}
```

#### Get All Orders (Admin Only)
**GET** `/api/orders`

Headers:
```
Authorization: Bearer <token>
```

Query Parameters:
- `page` (optional): Page number
- `limit` (optional): Items per page
- `status` (optional): Filter by status (pending, confirmed, delivered, cancelled)

#### Get Single Order (Admin Only)
**GET** `/api/orders/:id`

Headers:
```
Authorization: Bearer <token>
```

#### Update Order Status (Admin Only)
**PATCH** `/api/orders/:id/status`

Headers:
```
Authorization: Bearer <token>
Content-Type: application/json
```

Request:
```json
{
  "status": "confirmed"
}
```

Valid statuses: `pending`, `confirmed`, `delivered`, `cancelled`

---

### Health Check
**GET** `/api/health`

Response:
```json
{
  "status": "OK",
  "message": "GreenLight Market API is running"
}
```

---

## 💾 Database Schema

### Admin
```javascript
{
  username: String (unique, required),
  password: String (hashed, required),
  role: String (default: 'admin'),
  createdAt: Date,
  updatedAt: Date
}
```

### Product
```javascript
{
  name: {
    en: String (required),
    am: String (required)
  },
  price: Number (required, min: 0),
  category: String (required),
  stock: Number (required, min: 0),
  image: String (required),
  isOffer: Boolean (default: false),
  offerPrice: Number (min: 0),
  description: {
    en: String,
    am: String
  },
  createdAt: Date,
  updatedAt: Date
}
```

### Order
```javascript
{
  customerName: String (required),
  customerPhone: String (required),
  customerAddress: String (required),
  items: [{
    productId: ObjectId (ref: Product),
    name: String,
    quantity: Number (min: 1),
    price: Number
  }],
  total: Number (required),
  paymentMethod: String (enum: cash, whatsapp, phone),
  status: String (enum: pending, confirmed, delivered, cancelled),
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔒 Security Features

### ✅ Implemented
- **Password Hashing**: bcrypt with salt rounds
- **JWT Authentication**: 7-day token expiration
- **Protected Routes**: Admin-only endpoints
- **Input Validation**: Request body validation
- **CORS**: Configured for frontend origin
- **Environment Variables**: Secrets in .env
- **Error Handling**: Global error handler
- **Stock Management**: Prevents overselling

### 🛡️ Best Practices
- Never commit `.env` file
- Use strong JWT_SECRET in production
- Enable HTTPS in production
- Rate limiting (add express-rate-limit)
- Input sanitization (add express-validator)
- MongoDB injection prevention (mongoose handles this)

---

## 📦 Project Structure

```
backend/
├── config/
│   └── db.js                 # MongoDB connection
├── controllers/
│   ├── authController.js     # Authentication logic
│   ├── productController.js  # Product CRUD
│   └── orderController.js    # Order management
├── middleware/
│   ├── auth.js              # JWT verification
│   └── validation.js        # Input validation
├── models/
│   ├── Admin.js             # Admin schema
│   ├── Product.js           # Product schema
│   └── Order.js             # Order schema
├── routes/
│   ├── auth.js              # Auth routes
│   ├── products.js          # Product routes
│   └── orders.js            # Order routes
├── .env                     # Environment variables
├── server.js                # Main server file
├── package.json             # Dependencies
└── README.md                # This file
```

---

## 🚀 Deployment

### Vercel / Netlify
1. Push code to GitHub
2. Connect repository
3. Set environment variables
4. Deploy

### Traditional Hosting
1. Install Node.js on server
2. Clone repository
3. Run `npm install`
4. Set environment variables
5. Use PM2: `pm2 start server.js`

### MongoDB Atlas (Cloud Database)
1. Create free cluster at mongodb.com/cloud/atlas
2. Get connection string
3. Update MONGODB_URI in .env

---

## 🧪 Testing API

### Using cURL
```bash
# Login
curl -X POST http://localhost:5000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username":"admin","password":"password"}'

# Get products
curl http://localhost:5000/api/products

# Create product (with token)
curl -X POST http://localhost:5000/api/products \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"name":{"en":"Apple","am":"ፖም"},"price":30,"category":"fruits","stock":50,"image":"/apple.jpg"}'
```

### Using Postman
1. Import endpoints
2. Set Authorization header for protected routes
3. Test all CRUD operations

---

## 📞 Support

For issues or questions:
- Check API responses for error messages
- Verify MongoDB is running
- Ensure JWT token is valid
- Check CORS configuration

---

**Built with ❤️ for GreenLight Mini Market**
