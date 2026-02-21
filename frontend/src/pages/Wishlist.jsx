import { useEffect, useState } from 'react'
import { orderApi } from '../api.js'

export default function Wishlist() {
  const [items, setItems] = useState([])

  useEffect(() => {
    orderApi.listWishlist().then((res) => setItems(res.results || res)).catch(() => setItems([]))
  }, [])

  return (
    <div>
      <div className="section-title">Wishlist</div>
      <div className="grid grid-3" style={{ marginTop: '1.5rem' }}>
        {items.map((w) => (
          <div key={w.id} className="card reveal">
            <div className="tag">Saved</div>
            <h3 style={{ margin: '0.6rem 0' }}>{w.product_name}</h3>
            <p style={{ color: 'var(--ink-soft)' }}>₹{w.product_price}</p>
          </div>
        ))}
      </div>
    </div>
  )
}