import { useState, useEffect } from 'react'
import api from '../services/mockApi'
import Navbar from './Navbar'

function SellerDashboard({ user, onLogout }) {
  const [activeTab, setActiveTab] = useState('add')
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(false)
  const [editingProduct, setEditingProduct] = useState(null)
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    category: '',
    price: '',
    quantity: '',
    description: ''
  })

  useEffect(() => {
    if (activeTab === 'manage') {
      loadProducts()
    }
  }, [activeTab])

  const loadProducts = async () => {
    try {
      const response = await api.get(`/api/products/seller/${user.id}`)
      setProducts(response.data.products)
    } catch (error) {
      console.error('Error loading products:', error)
    }
  }

  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const generateDescription = async () => {
    if (!formData.name || !formData.category || !formData.price) {
      alert('Please fill in name, category, and price first')
      return
    }

    setLoading(true)
    try {
      const response = await api.post('/api/ai/generate-description', {
        name: formData.name,
        category: formData.category,
        price: formData.price
      })
      
      if (response.data.success) {
        setFormData({ ...formData, description: response.data.description })
        alert('✨ AI Description Generated!')
      }
    } catch (error) {
      alert('Error generating description')
    } finally {
      setLoading(false)
    }
  }

  const handleAddProduct = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await api.post('/api/products', {
        ...formData,
        seller_id: user.id
      })
      
      if (response.data.success) {
        alert('✅ Product added successfully!')
        setFormData({
          name: '',
          category: '',
          price: '',
          quantity: '',
          description: ''
        })
        setActiveTab('manage')
      }
    } catch (error) {
      alert('Error adding product')
    } finally {
      setLoading(false)
    }
  }

  const handleEdit = (product) => {
    setEditingProduct(product)
    setFormData({
      name: product.name,
      category: product.category,
      price: product.price,
      quantity: product.quantity,
      description: product.description
    })
  }

  const handleUpdate = async (e) => {
    e.preventDefault()
    setLoading(true)

    try {
      const response = await api.put(`/api/products/${editingProduct.id}`, formData)
      
      if (response.data.success) {
        alert('✅ Product updated successfully!')
        setEditingProduct(null)
        setFormData({
          name: '',
          category: '',
          price: '',
          quantity: '',
          description: ''
        })
        loadProducts()
      }
    } catch (error) {
      alert('Error updating product')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this product?')) return

    try {
      const response = await api.delete(`/api/products/${id}`)
      
      if (response.data.success) {
        alert('✅ Product deleted successfully!')
        loadProducts()
      }
    } catch (error) {
      alert('Error deleting product')
    }
  }

  return (
    <div>
      <Navbar user={user} onLogout={onLogout} />
      
      <div className="container">
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'add' ? 'active' : ''}`}
            onClick={() => setActiveTab('add')}
          >
            ➕ Add Product
          </button>
          <button 
            className={`tab ${activeTab === 'manage' ? 'active' : ''}`}
            onClick={() => setActiveTab('manage')}
          >
            📦 Manage Products
          </button>
        </div>

        {activeTab === 'add' && (
          <div className="card">
            <h3>{editingProduct ? 'Edit Product' : 'Add New Product'}</h3>
            <form onSubmit={editingProduct ? handleUpdate : handleAddProduct}>
              <div className="form-group">
                <label>Product Name</label>
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="e.g., Running Shoes"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Category</label>
                  <input
                    type="text"
                    name="category"
                    className="form-control"
                    placeholder="e.g., Shoes, Electronics"
                    value={formData.category}
                    onChange={handleInputChange}
                    required
                  />
                </div>
                <div className="form-group">
                  <label>Price (₹)</label>
                  <input
                    type="number"
                    name="price"
                    className="form-control"
                    placeholder="e.g., 1500"
                    value={formData.price}
                    onChange={handleInputChange}
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label>Quantity</label>
                <input
                  type="number"
                  name="quantity"
                  className="form-control"
                  placeholder="e.g., 10"
                  value={formData.quantity}
                  onChange={handleInputChange}
                  required
                />
              </div>

              <div className="form-group">
                <label>Description</label>
                <textarea
                  name="description"
                  className="form-control"
                  placeholder="Product description..."
                  value={formData.description}
                  onChange={handleInputChange}
                  rows="4"
                />
              </div>

              <button 
                type="button" 
                className="btn btn-ai" 
                onClick={generateDescription}
                disabled={loading}
              >
                ✨ Generate AI Description
              </button>
              
              <button 
                type="submit" 
                className="btn btn-primary"
                disabled={loading}
              >
                {editingProduct ? 'Update Product' : 'Add Product'}
              </button>

              {editingProduct && (
                <button 
                  type="button" 
                  className="btn btn-secondary"
                  onClick={() => {
                    setEditingProduct(null)
                    setFormData({
                      name: '',
                      category: '',
                      price: '',
                      quantity: '',
                      description: ''
                    })
                  }}
                >
                  Cancel
                </button>
              )}
            </form>
          </div>
        )}

        {activeTab === 'manage' && (
          <div>
            {products.length === 0 ? (
              <div className="empty-state">
                <div className="empty-state-icon">📦</div>
                <h4>No products yet</h4>
                <p>Add your first product to get started</p>
              </div>
            ) : (
              products.map(product => (
                <div key={product.id} className="card">
                  <h4>{product.name}</h4>
                  <p><strong>Category:</strong> {product.category}</p>
                  <p><strong>Price:</strong> ₹{product.price}</p>
                  <p><strong>Stock:</strong> {product.quantity} units</p>
                  <p><strong>Description:</strong> {product.description}</p>
                  <div style={{ marginTop: '16px' }}>
                    <button 
                      className="btn btn-primary"
                      onClick={() => {
                        handleEdit(product)
                        setActiveTab('add')
                      }}
                    >
                      Edit
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(product.id)}
                    >
                      Delete
                    </button>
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

export default SellerDashboard
