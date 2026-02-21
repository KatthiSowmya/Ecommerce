import { useState, useEffect } from 'react'
import api from '../services/mockApi'
import Navbar from './Navbar'

function DeliveryDashboard({ user, onLogout }) {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    loadOrders()
  }, [])

  const loadOrders = async () => {
    try {
      const response = await api.get('/api/orders/pending')
      setOrders(response.data.orders)
    } catch (error) {
      console.error('Error loading orders:', error)
    }
  }

  const updateStatus = async (orderId, status) => {
    try {
      const response = await api.put(`/api/orders/${orderId}`, {
        status,
        delivery_id: user.id
      })
      
      if (response.data.success) {
        alert(`✅ Order status updated to: ${status}`)
        loadOrders()
      }
    } catch (error) {
      alert('Error updating status')
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const getStatusClass = (status) => {
    return `status status-${status.toLowerCase().replace(/ /g, '-')}`
  }

  const getNextAction = (order) => {
    switch (order.status) {
      case 'Payment Successful':
        return (
          <button 
            className="btn btn-primary"
            onClick={() => updateStatus(order.id, 'Picked Up')}
          >
            📦 Pick Up
          </button>
        )
      case 'Picked Up':
        return (
          <button 
            className="btn btn-primary"
            onClick={() => updateStatus(order.id, 'Out for Delivery')}
          >
            🚚 Out for Delivery
          </button>
        )
      case 'Out for Delivery':
        return (
          <button 
            className="btn btn-primary"
            onClick={() => updateStatus(order.id, 'Delivered')}
          >
            ✅ Mark Delivered
          </button>
        )
      default:
        return null
    }
  }

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="container">
        <div className="card">
          <h3>🚚 Pending Orders</h3>
          
          {orders.length === 0 ? (
            <div className="empty-state">
              <div className="empty-state-icon">✅</div>
              <h4>No pending orders</h4>
              <p>All orders have been delivered</p>
            </div>
          ) : (
            orders.map(order => (
              <div key={order.id} className="order-item">
                <h4>Order #{order.id}</h4>
                <p><strong>Product:</strong> {order.product_name}</p>
                <p><strong>Date:</strong> {formatDate(order.created_at)}</p>
                <div className="order-meta">
                  <span className={getStatusClass(order.status)}>
                    {order.status}
                  </span>
                  <div>
                    {getNextAction(order)}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default DeliveryDashboard
