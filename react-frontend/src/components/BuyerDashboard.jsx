import { useState, useEffect } from 'react'
import api from '../services/mockApi'
import Navbar from './Navbar'

function BuyerDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('products')
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    loadProducts()
    loadOrders()
  }, [])

  const loadProducts = async () => {
    try {
      const response = await api.get('/api/products')
      setProducts(response.data.products)
    } catch (error) {
      console.error('Error loading products:', error)
    }
  }

  const loadOrders = async () => {
    try {
      const response = await api.get(`/api/orders/buyer/${user.id}`)
      setOrders(response.data.orders)
    } catch (error) {
      console.error('Error loading orders:', error)
    }
  }

  const handleAISearch = async () => {
    if (!searchQuery.trim()) {
      loadProducts()
      return
    }

    setLoading(true)
    try {
      const response = await api.post('/api/ai/search', { query: searchQuery })
      
      if (response.data.success) {
        setProducts(response.data.products)
        alert('🤖 AI Search completed!')
      }
    } catch (error) {
      alert('Error performing search')
    } finally {
      setLoading(false)
    }
  }

  const handleBuyProduct = async (productId) => {
    if (!window.confirm('Proceed to payment?')) return

    try {
      const response = await api.post('/api/orders', {
        product_id: productId,
        buyer_id: user.id
      })
      
      if (response.data.success) {
        alert('✅ Payment Successful! Order placed.')
        loadProducts()
        loadOrders()
      } else {
        alert(response.data.message || 'Error placing order')
      }
    } catch (error) {
      alert('Error placing order')
    }
  }

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString()
  }

  const getStatusClass = (status) => {
    return `status status-${status.toLowerCase().replace(/ /g, '-')}`
  }

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="container">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'products' ? 'active' : ''}`}
            onClick={() => setActiveTab('products')}
          >
            🛍️ Products
          </button>
          <button 
            className={`tab ${activeTab === 'orders' ? 'active' : ''}`}
            onClick={() => {
              setActiveTab('orders')
              loadOrders()
            }}
          >
            📦 My Orders
          </button>
        </div>

        {activeTab === 'products' && (
          <div>
            <div className="search-bar">
              <input
                type="text"
                placeholder="Try: 'cheap shoes under 2000' or 'electronics'"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAISearch()}
              />
              <button 
                className="btn btn-ai" 
                onClick={handleAISearch}
                disabled={loading}
              >
                🤖 AI Search
              </button>
              <button 
                className="btn btn-secondary" 
                onClick={() => {
                  setSearchQuery('')
                  loadProducts()
                }}
              >
                Show All
              </button>
            </div>

            {products.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">🔍</div>
                <h4>No products found</h4>
                <p>Try a different search query</p>
              </div>
            ) : (
              <div className="product-grid">
                {products.map(product => (
                  <div key={product.id} className="product-card">
                    <div className="product-img">🛍️</div>
                    <div className="product-info">
                      <h4>{product.name}</h4>
                      <div className="product-category">{product.category}</div>
                      <div className="product-price">₹{product.price}</div>
                      <div className="product-stock">Stock: {product.quantity} units</div>
                      <div className="product-desc">{product.description}</div>
                      <div className="product-actions">
                        <button 
                          className="btn btn-primary"
                          onClick={() => handleBuyProduct(product.id)}
                        >
                          Buy Now
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {activeTab === 'orders' && (
          <div>
            {orders.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📦</div>
                <h4>No orders yet</h4>
                <p>Start shopping to see your orders here</p>
              </div>
            ) : (
              orders.map(order => (
                <div key={order.id} className="order-item">
                  <h4>Order #{order.id}</h4>
                  <p><strong>Product:</strong> {order.product_name}</p>
                  <p><strong>Price:</strong> ₹{order.price}</p>
                  <p><strong>Date:</strong> {formatDate(order.created_at)}</p>
                  <div className="order-meta">
                    <span className={getStatusClass(order.status)}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default BuyerDashboard
