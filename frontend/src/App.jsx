import { Routes, Route } from 'react-router-dom'
import Shell from './components/Shell.jsx'
import Home from './pages/Home.jsx'
import ProductList from './pages/ProductList.jsx'
import ProductDetail from './pages/ProductDetail.jsx'
import Cart from './pages/Cart.jsx'
import Wishlist from './pages/Wishlist.jsx'
import BuyerOrders from './pages/BuyerOrders.jsx'
import SellerDashboard from './pages/SellerDashboard.jsx'
import DeliveryDashboard from './pages/DeliveryDashboard.jsx'
import Auth from './pages/Auth.jsx'

export default function App() {
  return (
    <Shell>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<ProductList />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/orders" element={<BuyerOrders />} />
        <Route path="/seller" element={<SellerDashboard />} />
        <Route path="/delivery" element={<DeliveryDashboard />} />
        <Route path="/auth" element={<Auth />} />
      </Routes>
    </Shell>
  )
}
