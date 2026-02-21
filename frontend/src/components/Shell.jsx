import { Link, NavLink, useLocation } from 'react-router-dom'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/seller', label: 'Seller' },
  { to: '/delivery', label: 'Delivery' },
]

export default function Shell({ children }) {
  const location = useLocation()

  return (
    <div>
      <header className="nav">
        <div className="container nav-inner">
          <Link to="/" className="badge">Myntra-Style</Link>
          <div className="search">
            <span>🔎</span>
            <input placeholder="Search brands, categories, products" />
          </div>
          <nav className="nav-links">
            {nav.map((item) => (
              <NavLink key={item.to} to={item.to} style={{ opacity: location.pathname === item.to ? 1 : 0.7 }}>
                {item.label}
              </NavLink>
            ))}
            <NavLink to="/wishlist">Wishlist</NavLink>
            <NavLink to="/cart">Cart</NavLink>
            <NavLink to="/auth">Login</NavLink>
          </nav>
        </div>
      </header>
      <main className="container" style={{ paddingTop: '1.5rem' }}>
        {children}
      </main>
      <footer className="footer container">
        Built for interviews and demos. Role-based flows for buyers, sellers, and delivery partners.
      </footer>
    </div>
  )
}
