const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:8000'

// Token management functions
export function getAccessToken() {
  return localStorage.getItem('access_token')
}

export function setTokens({ access, refresh }) {
  if (access) localStorage.setItem('access_token', access)
  if (refresh) localStorage.setItem('refresh_token', refresh)
}

export function clearTokens() {
  localStorage.removeItem('access_token')
  localStorage.removeItem('refresh_token')
}

// Core fetch wrapper with proper error handling
async function apiFetch(path, options = {}) {
  const headers = {
    'Content-Type': 'application/json',
    ...(options.headers || {}),
  }
  
  // Add authorization token if available
  const token = getAccessToken()
  if (token) {
    headers.Authorization = `Bearer ${token}`
  }
  
  try {
    const res = await fetch(`${API_BASE}${path}`, { 
      ...options, 
      headers 
    })
    
    // Try to parse JSON response
    let data = {}
    const contentType = res.headers.get('content-type')
    if (contentType && contentType.includes('application/json')) {
      data = await res.json()
    }
    
    // Handle non-OK responses
    if (!res.ok) {
      const message = data.detail || data.message || data.error || `Request failed with status ${res.status}`
      throw new Error(message)
    }
    
    return data
  } catch (error) {
    // Re-throw with better error message
    if (error instanceof Error) {
      throw error
    }
    throw new Error('Network request failed')
  }
}

// Authentication API
export const authApi = {
  login: (email, password) => 
    apiFetch('/api/login', { 
      method: 'POST', 
      body: JSON.stringify({ email, password }) 
    }),
  
  register: (payload) => 
    apiFetch('/api/users/register/', { 
      method: 'POST', 
      body: JSON.stringify(payload) 
    }),
  
  me: () => 
    apiFetch('/api/users/me/'),
}

// Catalog/Product API
export const catalogApi = {
  listProducts: (params = '') => 
    apiFetch(`/api/catalog/products/${params}`),
  
  getProduct: (id) => 
    apiFetch(`/api/catalog/products/${id}/`),
  
  createProduct: (payload) => 
    apiFetch('/api/catalog/products/', { 
      method: 'POST', 
      body: JSON.stringify(payload) 
    }),
  
  updateProduct: (id, payload) => 
    apiFetch(`/api/catalog/products/${id}/`, { 
      method: 'PUT', 
      body: JSON.stringify(payload) 
    }),
  
  deleteProduct: (id) => 
    apiFetch(`/api/catalog/products/${id}/`, { 
      method: 'DELETE' 
    }),
  
  listCategories: () => 
    apiFetch('/api/catalog/categories/'),
}

// Order API
export const orderApi = {
  listBuyerOrders: () => 
    apiFetch('/api/orders/buyer-orders/'),
  
  listSellerOrders: () => 
    apiFetch('/api/orders/seller-orders/'),
  
  createOrder: (payload) => 
    apiFetch('/api/orders/buyer-orders/', { 
      method: 'POST', 
      body: JSON.stringify(payload) 
    }),
  
  addWishlist: (product) => 
    apiFetch('/api/orders/wishlist/', { 
      method: 'POST', 
      body: JSON.stringify({ product }) 
    }),
  
  listWishlist: () => 
    apiFetch('/api/orders/wishlist/'),
}

// User API
export const userApi = {
  createAddress: (payload) => 
    apiFetch('/api/users/addresses/', { 
      method: 'POST', 
      body: JSON.stringify(payload) 
    }),
}

// Delivery API
export const deliveryApi = {
  listDeliveries: () => 
    apiFetch('/api/delivery/deliveries/'),
  
  updateStatus: (id, status) =>
    apiFetch(`/api/delivery/deliveries/${id}/update_status/`, { 
      method: 'PATCH', 
      body: JSON.stringify({ status }) 
    }),
}
