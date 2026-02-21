import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { catalogApi } from '../api.js'
import { addToCart } from '../cart.js'

export default function ProductList() {
  const [query, setQuery] = useState('')
  const [minPrice, setMinPrice] = useState('')
  const [maxPrice, setMaxPrice] = useState('')
  const [products, setProducts] = useState([])
  const [error, setError] = useState('')

  const fetchProducts = () => {
    const params = new URLSearchParams()
    if (query) params.set('q', query)
    if (minPrice) params.set('min_price', minPrice)
    if (maxPrice) params.set('max_price', maxPrice)
    const qs = params.toString() ? `?${params.toString()}` : ''
    catalogApi.listProducts(`/${qs}`)
      .then((res) => setProducts(res.results || []))
      .catch((err) => setError(err.message))
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div>
      <div className="section-title">Shop the edit</div>
      <div className="card" style={{ marginTop: '1rem' }}>
        <div className="grid grid-2">
          <input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="Search by name or brand" />
          <div style={{ display: 'flex', gap: '0.8rem', flexWrap: 'wrap' }}>
            <input value={minPrice} onChange={(e) => setMinPrice(e.target.value)} placeholder="Min price" />
            <input value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} placeholder="Max price" />
            <button className="btn" onClick={fetchProducts}>Apply</button>
          </div>
        </div>
        {error && <div style={{ color: 'crimson', marginTop: '0.6rem' }}>{error}</div>}
      </div>

      <div className="grid grid-3" style={{ marginTop: '1.5rem' }}>
        {products.map((p) => (
          <div key={p.id} className="card reveal">
            <img src={p.images?.[0]?.image || 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80'} alt={p.name} style={{ borderRadius: '16px', marginBottom: '1rem' }} />
            <div className="tag">{p.brand}</div>
            <h3 style={{ margin: '0.6rem 0' }}>{p.name}</h3>
            <p style={{ color: 'var(--ink-soft)' }}>₹{p.price} <span style={{ textDecoration: 'line-through', fontSize: '0.9rem' }}>₹{p.mrp}</span></p>
            <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
              <Link className="btn accent" to={`/product/${p.id}`}>View</Link>
              <button className="btn" onClick={() => addToCart(p.id)}>Add to cart</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}