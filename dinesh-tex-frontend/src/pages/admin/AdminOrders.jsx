import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import api from '../../utils/api'
import useAuthStore from '../../store/authStore'
import toast from 'react-hot-toast'

const statusOptions = ['pending_verification', 'payment_verified', 'processing', 'shipped', 'delivered', 'cancelled']
const statusColors = { pending_verification: 'bg-yellow-100 text-yellow-700', payment_verified: 'bg-blue-100 text-blue-700', processing: 'bg-purple-100 text-purple-700', shipped: 'bg-indigo-100 text-indigo-700', delivered: 'bg-green-100 text-green-700', cancelled: 'bg-red-100 text-red-700' }

export default function AdminOrders() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')

  useEffect(() => { if (user?.role !== 'admin') { navigate('/'); return } fetchOrders() }, [user, filter])

  const fetchOrders = () => {
    const params = filter ? `?status=${filter}` : ''
    api.get(`/admin/orders${params}`).then(({ data }) => { setOrders(data.orders); setLoading(false) }).catch(() => setLoading(false))
  }

  const updateStatus = async (id, status) => {
    await api.put(`/admin/orders/${id}/status`, { status }); toast.success('Status updated'); fetchOrders()
  }

  const deleteOrder = async (id) => {
    if (!confirm('Delete this order?')) return
    await api.delete(`/admin/orders/${id}`); toast.success('Order deleted'); fetchOrders()
  }

  return (
    <>
      <Helmet><title>Manage Orders | Admin</title></Helmet>
      <div className="bg-maroon-900 py-8"><div className="max-w-7xl mx-auto px-4"><h1 className="font-playfair text-gold-500 text-3xl">Orders</h1></div></div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          <button onClick={() => setFilter('')} className={`px-4 py-2 rounded-full font-poppins text-xs whitespace-nowrap ${!filter ? 'bg-maroon-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>All</button>
          {statusOptions.map(s => <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full font-poppins text-xs whitespace-nowrap capitalize ${filter === s ? 'bg-maroon-900 text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>{s.replace(/_/g, ' ')}</button>)}
        </div>
        <div className="bg-white rounded-sm shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full font-poppins text-sm">
              <thead><tr className="bg-gray-50"><th className="text-left px-4 py-3 text-gray-400 font-normal">Order</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Customer</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Amount</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Status</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Actions</th></tr></thead>
              <tbody>
                {orders.map(o => (
                  <tr key={o.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-maroon-900">#{o.order_number}</td>
                    <td className="px-4 py-3"><p>{o.customer_name}</p><p className="text-gray-400 text-xs">{o.customer_email}</p></td>
                    <td className="px-4 py-3 font-semibold">₹{Number(o.total).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full capitalize ${statusColors[o.status]}`}>{o.status?.replace(/_/g, ' ')}</span></td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <select value={o.status} onChange={(e) => updateStatus(o.id, e.target.value)} className="input-field text-xs py-1 px-2 w-40">
                          {statusOptions.map(s => <option key={s} value={s}>{s.replace(/_/g, ' ')}</option>)}
                        </select>
                        <button onClick={() => deleteOrder(o.id)} className="bg-red-50 text-red-600 hover:bg-red-100 text-xs px-3 py-1 rounded-sm whitespace-nowrap">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
