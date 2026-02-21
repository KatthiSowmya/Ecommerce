import { useEffect, useState } from 'react'
import { orderApi } from '../api.js'

export default function BuyerOrders() {
  const [orders, setOrders] = useState([])

  useEffect(() => {
    orderApi.listBuyerOrders().then((res) => setOrders(res.results || res)).catch(() => setOrders([]))
  }, [])

  return (
    <div>
      <div className="section-title">Order history</div>
      <div className="card" style={{ marginTop: '1rem' }}>
        <table className="table">
          <thead>
            <tr>
              <th>Order</th>
              <th>Date</th>
              <th>Total</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((o) => (
              <tr key={o.id}>
                <td>MN-{o.id}</td>
                <td>{new Date(o.created_at).toLocaleDateString()}</td>
                <td>₹{o.total_amount}</td>
                <td><span className="status out">{o.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}