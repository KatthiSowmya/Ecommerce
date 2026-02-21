import { useEffect, useState } from 'react'
import { catalogApi, orderApi, userApi } from '../api.js'
import { getCart, removeFromCart, clearCart } from '../cart.js'

export default function Cart() {
  const [items, setItems] = useState([])
  const [products, setProducts] = useState([])
  const [address, setAddress] = useState({ line1: '', city: '', state: '', postal_code: '' })
  const [message, setMessage] = useState('')

  useEffect(() => {
    setItems(getCart())
    catalogApi.listProducts('/')
      .then((res) => setProducts(res.results || []))
      .catch(() => setProducts([]))
  }, [])

  const cartProducts = items.map((i) => ({
    ...i,
    product: products.find((p) => p.id === i.product_id),
  })).filter((i) => i.product)

  const total = cartProducts.reduce((sum, i) => sum + Number(i.product.price) * i.quantity, 0)

  const checkout = async () => {
    try {
      const addr = await userApi.createAddress({
        label: 'Home',
        line1: address.line1,
        line2: '',
        city: address.city,
        state: address.state,
        postal_code: address.postal_code,
        country: 'India',
        is_default: true,
      })
      await orderApi.createOrder({
        address_id: addr.id,
        items: cartProducts.map((i) => ({ product_id: i.product_id, quantity: i.quantity })),
      })
      clearCart()
      setItems([])
      setMessage('Order placed successfully')
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <div className="grid grid-2">
      <div>
        <div className="section-title">Your cart</div>
        {cartProducts.map((i) => (
          <div key={i.product_id} className="card" style={{ marginTop: '1rem', display: 'flex', gap: '1rem' }}>
            <img src={i.product.images?.[0]?.image} alt={i.product.name} style={{ width: '120px', borderRadius: '12px' }} />
            <div>
              <h3 style={{ margin: '0 0 0.4rem' }}>{i.product.name}</h3>
              <p style={{ color: 'var(--ink-soft)' }}>₹{i.product.price} x {i.quantity}</p>
              <button className="btn" onClick={() => { removeFromCart(i.product_id); setItems(getCart()) }}>Remove</button>
            </div>
          </div>
        ))}
      </div>
      <div className="card" style={{ height: 'fit-content' }}>
        <div className="section-title">Summary</div>
        <p>Total: ₹{total}</p>
        <div style={{ display: 'grid', gap: '0.6rem', marginTop: '1rem' }}>
          <input placeholder="Address line" value={address.line1} onChange={(e) => setAddress({ ...address, line1: e.target.value })} />
          <input placeholder="City" value={address.city} onChange={(e) => setAddress({ ...address, city: e.target.value })} />
          <input placeholder="State" value={address.state} onChange={(e) => setAddress({ ...address, state: e.target.value })} />
          <input placeholder="Postal code" value={address.postal_code} onChange={(e) => setAddress({ ...address, postal_code: e.target.value })} />
        </div>
        <div style={{ marginTop: '1rem' }}>
          <button className="btn accent" onClick={checkout}>Checkout</button>
        </div>
        <div style={{ marginTop: '1rem' }} className="tag">UPI / Card / COD simulated</div>
        {message && <div style={{ marginTop: '0.6rem' }}>{message}</div>}
      </div>
    </div>
  )
}