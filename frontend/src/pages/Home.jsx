import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { catalogApi } from '../api.js'
import { categories } from '../data.js'

export default function Home() {
  const [products, setProducts] = useState([])

  useEffect(() => {
    catalogApi.listProducts('/')
      .then((res) => setProducts(res.results || []))
      .catch(() => setProducts([]))
  }, [])

  return (
    <div>
      <section className="hero">
        <div className="reveal">
          <span className="badge">Season 26 Drop</span>
          <h1>Style-first commerce with seller, buyer, and delivery roles.</h1>
          <p>
            A Myntra-like marketplace experience with curated collections, real-time stock, and delivery tracking.
            Built as a full-stack interview-ready product.
          </p>
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link className="btn accent" to="/shop">Shop the collection</Link>
            <Link className="btn" to="/auth">Start selling</Link>
          </div>
        </div>
        <div className="hero-card reveal" style={{ animationDelay: '0.2s' }}>
          <div className="grid grid-2">
            <div>
              <div className="tag">Today&apos;s highlight</div>
              <h3 style={{ margin: '0.6rem 0' }}>Skyline streetwear set</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Limited drop with fast checkout and delivery simulation.</p>
              <button className="btn accent">Buy now</button>
            </div>
            <div>
              <img
                alt="Streetwear"
                src="https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80"
                style={{ borderRadius: '18px' }}
              />
            </div>
          </div>
        </div>
      </section>

      <section style={{ margin: '2.5rem 0' }}>
        <div className="section-title">Shop by category</div>
        <div className="grid grid-3" style={{ marginTop: '1rem' }}>
          {categories.map((cat) => (
            <div key={cat.id} className="card reveal" style={{ animationDelay: `${cat.id * 0.05}s` }}>
              <div className="tag">{cat.count} items</div>
              <h3 style={{ margin: '0.6rem 0' }}>{cat.name}</h3>
              <p style={{ color: 'var(--ink-soft)' }}>Curated essentials & premium edits.</p>
              <Link to="/shop" className="btn">Explore</Link>
            </div>
          ))}
        </div>
      </section>

      <section style={{ marginBottom: '3rem' }}>
        <div className="section-title">Trending now</div>
        <div className="grid grid-3" style={{ marginTop: '1rem' }}>
          {products.slice(0, 3).map((p) => (
            <div key={p.id} className="card reveal">
              <img src={p.images?.[0]?.image || 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=600&q=80'} alt={p.name} style={{ borderRadius: '16px', marginBottom: '1rem' }} />
              <div className="tag">{p.brand}</div>
              <h3 style={{ margin: '0.6rem 0' }}>{p.name}</h3>
              <p style={{ color: 'var(--ink-soft)' }}>₹{p.price} <span style={{ textDecoration: 'line-through', fontSize: '0.9rem' }}>₹{p.mrp}</span></p>
              <Link className="btn accent" to={`/product/${p.id}`}>View</Link>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}