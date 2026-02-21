import { useEffect, useState } from 'react'
import { deliveryApi } from '../api.js'

export default function DeliveryDashboard() {
  const [jobs, setJobs] = useState([])
  const [message, setMessage] = useState('')

  const load = () => {
    deliveryApi.listDeliveries().then((res) => setJobs(res.results || res)).catch(() => setJobs([]))
  }

  useEffect(() => {
    load()
  }, [])

  const updateStatus = async (id, status) => {
    try {
      await deliveryApi.updateStatus(id, status)
      setMessage('Status updated')
      load()
    } catch (err) {
      setMessage(err.message)
    }
  }

  return (
    <div className="grid grid-2">
      <div>
        <div className="section-title">Delivery console</div>
        <div className="card" style={{ marginTop: '1rem' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Job</th>
                <th>Address</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {jobs.map((job) => (
                <tr key={job.id}>
                  <td>DL-{job.id}</td>
                  <td>{job.delivery_address}</td>
                  <td><span className="status out">{job.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <div className="card">
        <h3>Update status</h3>
        <p style={{ color: 'var(--ink-soft)' }}>Select a job and update its status.</p>
        <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
          {jobs.map((job) => (
            <div key={job.id} style={{ marginBottom: '0.6rem' }}>
              <div className="tag">DL-{job.id}</div>
              <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap', marginTop: '0.4rem' }}>
                <button className="btn" onClick={() => updateStatus(job.id, 'picked_up')}>Picked up</button>
                <button className="btn" onClick={() => updateStatus(job.id, 'out_for_delivery')}>Out for delivery</button>
                <button className="btn accent" onClick={() => updateStatus(job.id, 'delivered')}>Delivered</button>
              </div>
            </div>
          ))}
        </div>
        {message && <div style={{ marginTop: '0.6rem' }}>{message}</div>}
      </div>
    </div>
  )
}