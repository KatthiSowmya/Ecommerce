import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Login from './components/Login'
import SellerDashboard from './components/SellerDashboard'
import BuyerDashboard from './components/BuyerDashboard'
import DeliveryDashboard from './components/DeliveryDashboard'
import './App.css'

function App() {
  const [user, setUser] = useState(null)

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <Router>
      <Routes>
        <Route 
          path="/" 
          element={
            user ? (
              user.role === 'seller' ? <Navigate to="/seller" /> :
              user.role === 'buyer' ? <Navigate to="/buyer" /> :
              <Navigate to="/delivery" />
            ) : (
              <Login setUser={setUser} />
            )
          } 
        />
        <Route 
          path="/seller" 
          element={
            user && user.role === 'seller' ? (
              <SellerDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/buyer" 
          element={
            user && user.role === 'buyer' ? (
              <BuyerDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
        <Route 
          path="/delivery" 
          element={
            user && user.role === 'delivery' ? (
              <DeliveryDashboard user={user} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" />
            )
          } 
        />
      </Routes>
    </Router>
  )
}

export default App
