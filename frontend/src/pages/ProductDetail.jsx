import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { catalogApi } from '../api.js'
import { addToCart } from '../cart.js'

export default function ProductDetail() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {
    catalogApi.getProduct(id).then(setProduct).catch(() => setProduct(null))
  }, [id])

  if (!product) return <div className="card">Loading...</div>

  return (
    <div className="grid grid-2">
      <div className="card">
        <img src={product.images?.[0]?.image || 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80'} alt={product.name} style={{ borderRadius: '18px' }} />
      </div>
      <div className="card">
        <div className="tag">{product.brand}</div>
        <h2 style={{ marginTop: '0.6rem' }}>{product.name}</h2>
        <p style={{ color: 'var(--ink-soft)' }}>{product.description}</p>
        <h3>₹{product.price} <span style={{ textDecoration: 'line-through', fontSize: '0.9rem' }}>₹{product.mrp}</span></h3>
        <div style={{ display: 'flex', gap: '0.8rem', margin: '1rem 0' }}>
          <button className="btn accent">Buy now</button>
          <button className="btn" onClick={() => addToCart(product.id)}>Add to cart</button>
        </div>
        <div className="card" style={{ background: '#f7fbff', border: '1px solid #e3eefb' }}>
          <strong>Delivery ETA:</strong> 2-4 days
          <br />
          <strong>Return:</strong> 14 days easy return
        </div>
        <div style={{ marginTop: '1rem' }}>
          <Link to="/shop">Back to shop</Link>
        </div>
      </div>
    </div>
  )
}