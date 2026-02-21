import { useEffect, useState } from 'react'
import { catalogApi, orderApi } from '../api.js'

const emptyForm = {
  name: '',
  description: '',
  brand: '',
  price: '',
  mrp: '',
  discount_percent: 0,
  stock_qty: 0,
  category: '',
}

export default function SellerDashboard() {
  const [products, setProducts] = useState([])
  const [orders, setOrders] = useState([])
  const [categories, setCategories] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [message, setMessage] = useState('')

  const load = () => {
    catalogApi.listProducts('/?mine=1').then((res) => setProducts(res.results || [])).catch(() => setProducts([]))
    orderApi.listSellerOrders().then((res) => setOrders(res.results || res)).catch(() => setOrders([]))
    catalogApi.listCategories().then((res) => setCategories(res.results || res)).catch(() => setCategories([]))
  }

  useEffect(() => {
    load()
  }, [])

  const submit = async () => {
    try {
      const payload = {
        ...form,
        price: Number(form.price),
        mrp: Number(form.mrp),
        discount_percent: Number(form.discount_percent),
        stock_qty: Number(form.stock_qty),
        category: form.category || null,
      }
      await catalogApi.createProduct(payload)
      setForm(emptyForm)
      setMessage('Product created')
      load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <div className="grid grid-2">
      <div>
        <div className="section-title">Seller dashboard</div>
        <div className="metrics" style={{ marginTop: '1rem' }}>
          <div className="metric">
            <div className="tag">Today</div>
            <h3>₹{orders.reduce((sum, o) => sum + Number(o.price || 0), 0)}</h3>
            <p style={{ color: 'var(--ink-soft)' }}>Gross sales</p>
          </div>
          <div className="metric">
            <div className="tag">Live</div>
            <h3>{products.length}</h3>
            <p style={{ color: 'var(--ink-soft)' }}>Active products</p>
          </div>
          <div className="metric">
            <div className="tag">Pending</div>
            <h3>{orders.length}</h3>
            <p style={{ color: 'var(--ink-soft)' }}>Orders to pack</p>
          </div>
        </div>

        <div className="card" style={{ marginTop: '1.5rem' }}>
          <h3>Orders</h3>
          <table className="table">
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id}>
                  <td>{o.product_name}</td>
                  <td>{o.quantity}</td>
                  <td><span className={`status ${o.status === 'packed' ? 'packed' : 'ready'}`}>{o.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="card">
        <h3>Add product</h3>
        <div style={{ display: 'grid', gap: '0.6rem', marginTop: '0.6rem' }}>
          <input placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
          <input placeholder="Brand" value={form.brand} onChange={(e) => setForm({ ...form, brand: e.target.value })} />
          <input placeholder="Price" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input placeholder="MRP" value={form.mrp} onChange={(e) => setForm({ ...form, mrp: e.target.value })} />
          <input placeholder="Stock" value={form.stock_qty} onChange={(e) => setForm({ ...form, stock_qty: e.target.value })} />
          <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
          <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
            <option value="">Select category</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
          <button className="btn accent" onClick={submit}>Add product</button>
          {message && <div>{message}</div>}
        </div>

        <h3 style={{ marginTop: '1.5rem' }}>My products</h3>
        {products.map((p) => (
          <div key={p.id} style={{ display: 'flex', gap: '1rem', marginBottom: '1rem' }}>
            <img src={p.images?.[0]?.image} alt={p.name} style={{ width: '90px', borderRadius: '12px' }} />
            <div>
              <strong>{p.name}</strong>
              <div className="tag">Stock: {p.stock_qty}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}