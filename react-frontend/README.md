# React Frontend - AI E-Commerce

Beautiful Myntra-inspired React frontend for the AI E-Commerce platform.

## 🚀 Quick Start

```bash
cd react-frontend
npm install
npm run dev
```

Frontend runs on: **http://localhost:5173**

## 🎨 Features

### Beautiful UI
- Myntra-inspired design
- Smooth animations
- Responsive layout
- Modern color scheme

### Role-Based Dashboards

#### 🏪 Seller Dashboard
- Add products with AI description generator
- Full CRUD operations (Create, Read, Update, Delete)
- Product management interface
- Real-time inventory tracking

#### 🛍️ Buyer Dashboard
- Browse products in beautiful grid layout
- AI-powered natural language search
- One-click purchase with mock payment
- Order tracking with status updates

#### 🚚 Delivery Dashboard
- View pending orders
- Update order status progressively
- Clean order management interface

## 📦 Tech Stack

- **React 18** - UI library
- **React Router** - Navigation
- **Axios** - HTTP client
- **Vite** - Build tool (fast!)
- **CSS3** - Styling

## 🎯 Demo Accounts

- Seller: `seller1` / `pass123`
- Buyer: `buyer1` / `pass123`
- Delivery: `delivery1` / `pass123`

## 📁 Project Structure

```
react-frontend/
├── src/
│   ├── components/
│   │   ├── Login.jsx
│   │   ├── Login.css
│   │   ├── Navbar.jsx
│   │   ├── SellerDashboard.jsx
│   │   ├── BuyerDashboard.jsx
│   │   └── DeliveryDashboard.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── main.jsx
│   └── index.css
├── index.html
├── vite.config.js
└── package.json
```

## 🔧 Configuration

Backend API is proxied through Vite config:
```javascript
proxy: {
  '/api': {
    target: 'http://localhost:8000',
    changeOrigin: true
  }
}
```

## 🎨 UI Components

### Login Screen
- Gradient background
- Animated card entrance
- Demo account information
- Error handling

### Product Cards
- Gradient image placeholders
- Hover effects
- Quick actions
- Responsive grid

### Order Management
- Status badges with colors
- Timeline view
- Action buttons
- Real-time updates

## 🚀 Build for Production

```bash
npm run build
```

Output will be in `dist/` folder.

## 📝 Notes

- Make sure backend is running on port 8000
- Vite dev server runs on port 5173
- Hot module replacement enabled
- All API calls are proxied to backend

---

**Built with React + Vite** | Modern | Fast | Beautiful
