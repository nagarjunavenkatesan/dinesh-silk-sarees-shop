import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiPackage, FiEye } from 'react-icons/fi'
import api from '../utils/api'

const statusColors = {
  pending_verification: 'bg-yellow-100 text-yellow-700',
  payment_verified: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/orders').then(({ data }) => { setOrders(data); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  return (
    <>
      <Helmet><title>My Orders | Dinesh Tex</title></Helmet>
      <div className="bg-maroon-900 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><h1 className="font-playfair text-gold-500 text-4xl">My Orders</h1></div></div>
      <div className="max-w-5xl mx-auto px-4 py-12">
        {loading ? (
          <div className="space-y-4">{[1, 2, 3].map((i) => <div key={i} className="bg-white p-6 rounded-sm shadow-sm animate-pulse"><div className="h-4 bg-gray-200 rounded w-1/3 mb-3"></div><div className="h-3 bg-gray-200 rounded w-1/2"></div></div>)}</div>
        ) : orders.length === 0 ? (
          <div className="text-center py-20"><FiPackage className="mx-auto text-gray-200 mb-4" size={64} /><p className="font-playfair text-2xl text-gray-300 mb-6">No orders yet</p><Link to="/products" className="btn-primary">Start Shopping</Link></div>
        ) : (
          <div className="space-y-4">
            {orders.map((order, i) => (
              <motion.div key={order.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-white p-6 rounded-sm shadow-md">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <p className="font-poppins text-xs text-gray-400">Order #{order.order_number}</p>
                    <p className="font-playfair text-maroon-900 font-semibold">{order.product_names || 'Order'}</p>
                    <p className="font-poppins text-gray-400 text-sm mt-1">{new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <span className={`font-poppins text-xs px-3 py-1 rounded-full capitalize ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>{order.status?.replace(/_/g, ' ')}</span>
                    <p className="font-poppins font-bold text-maroon-900">₹{Number(order.total).toLocaleString('en-IN')}</p>
                    <Link to={`/order/${order.id}`} className="text-maroon-900 hover:text-gold-600"><FiEye size={18} /></Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
