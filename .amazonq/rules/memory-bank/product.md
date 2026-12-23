# Product Overview

## Project Purpose
GreenLight Mini Market is a next-generation smart shopping platform designed for 2026/2027 that enables neighborhood mini markets to provide modern online shopping experiences. The platform bridges traditional retail with digital convenience through bilingual support (English/Amharic) and instant ordering capabilities.

## Value Proposition
- **30-Second Conversion Goal**: Convert visitors to buyers in under 30 seconds through streamlined UX
- **Bilingual Accessibility**: Serve both English and Amharic-speaking customers with full language support
- **Instant Ordering**: WhatsApp integration for quick orders without complex checkout flows
- **Mobile-First Design**: Optimized for smartphone shopping, the primary device for target users
- **Trust Building**: Fresh daily stock indicators, fair pricing, and clean store reputation signals

## Key Features

### Smart Shopping Experience
- **Instant Online Ordering**: Add products to cart and checkout in seconds
- **WhatsApp Integration**: Direct ordering via WhatsApp with auto-generated formatted messages
- **Real-time Cart**: Live cart counter and slide-in cart panel with quantity management
- **Smart Search & Filters**: Advanced product filtering by category, price, and availability
- **Payment Options**: Multiple payment methods including Telebirr, CBE Birr, and bank transfers

### Bilingual Support
- **English & Amharic**: Complete bilingual interface with language switcher
- **Dynamic Content**: All text, product names, categories, and UI elements in both languages
- **RTL-Ready Architecture**: Future-proof design for right-to-left language support
- **Language Persistence**: User language preference saved in localStorage

### Modern UI/UX (2026 Standards)
- **Glassmorphism Design**: Beautiful glass panels with backdrop blur effects
- **Micro-animations**: Smooth transitions, hover effects, and loading states
- **Mobile-First**: Responsive design optimized for all devices
- **Green Theme**: Eco-friendly color palette with gradient effects
- **Floating Action Buttons**: Quick access to WhatsApp, cart, and phone contact

### Admin Management System
- **Product Management**: Full CRUD operations for products with image uploads
- **Order Management**: View, track, and update order statuses
- **Inventory Control**: Stock management and low-stock alerts
- **Authentication**: Secure admin login with JWT tokens
- **Dashboard Analytics**: Order statistics and product performance metrics

## Target Users

### Primary Users (Customers)
- Local residents seeking convenient online shopping
- Mobile-first users who prefer smartphone shopping
- Bilingual community (English and Amharic speakers)
- Users comfortable with WhatsApp for communication
- Price-conscious shoppers looking for fresh daily products

### Secondary Users (Store Owners/Admins)
- Mini market owners managing inventory and orders
- Store staff processing customer orders
- Business owners tracking sales and analytics
- Administrators managing product catalogs

## Use Cases

### Customer Use Cases
1. **Quick Browse & Order**: Browse products, add to cart, and order via WhatsApp in under 30 seconds
2. **Language Switching**: Toggle between English and Amharic for comfortable shopping
3. **Product Discovery**: Search and filter products by category, price, and availability
4. **Order Tracking**: View order history and track order status
5. **Multiple Payment Options**: Choose from WhatsApp order, Telebirr, CBE Birr, or bank transfer
6. **Mobile Shopping**: Complete shopping experience optimized for mobile devices

### Admin Use Cases
1. **Product Management**: Add, edit, delete products with images and bilingual descriptions
2. **Order Processing**: View incoming orders, update statuses, and manage fulfillment
3. **Inventory Management**: Track stock levels, update quantities, and manage availability
4. **Customer Communication**: Access customer contact information for order follow-ups
5. **Business Analytics**: Monitor order volumes, popular products, and sales trends

## Technical Architecture

### Multi-Package Workspace
- **Frontend (Root)**: Customer-facing React + TypeScript shopping platform
- **Admin Panel**: Separate React admin dashboard for store management
- **Backend**: Node.js + Express REST API with MongoDB database

### Key Technologies
- **Frontend**: React 18, TypeScript, Tailwind CSS, Zustand, Framer Motion
- **Backend**: Express.js, MongoDB, Mongoose, JWT authentication
- **Admin**: React 19, Vite, Tailwind CSS 4, Axios
- **Integrations**: WhatsApp API, EmailJS, Supabase (optional)

## Business Goals
- Reduce friction in online ordering process
- Increase conversion rates through bilingual support
- Build trust with transparency (stock status, pricing)
- Enable quick order fulfillment via WhatsApp
- Provide modern shopping experience for neighborhood markets
- Scale to multiple mini market locations
