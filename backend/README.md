# Backend API Server

AI E-commerce Backend API with in-memory data storage.

## Setup

```bash
cd backend
npm install
npm start
```

Server runs on: **http://localhost:8000**

## API Endpoints

### Authentication
- `POST /api/login` - User login

### AI Features
- `POST /api/ai/generate-description` - Generate product description
- `POST /api/ai/search` - AI-powered product search

### Products (Seller)
- `POST /api/products` - Create product
- `GET /api/products` - Get all products
- `GET /api/products/seller/:id` - Get seller's products
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product

### Orders (Buyer & Delivery)
- `POST /api/orders` - Place order
- `GET /api/orders/buyer/:id` - Get buyer's orders
- `GET /api/orders/pending` - Get pending orders
- `PUT /api/orders/:id` - Update order status

## Demo Users

- Seller: `seller1` / `pass123`
- Buyer: `buyer1` / `pass123`
- Delivery: `delivery1` / `pass123`

## Tech Stack

- Node.js + Express
- CORS enabled
- In-memory arrays (no database)
- Body-parser for JSON
