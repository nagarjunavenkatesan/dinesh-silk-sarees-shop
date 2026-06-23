import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiPackage, FiShoppingBag, FiUsers, FiDollarSign, FiClock, FiStar, FiBarChart2 } from 'react-icons/fi'
import api from '../../utils/api'
import useAuthStore from '../../store/authStore'

const statusColors = {
  pending_verification: 'bg-yellow-100 text-yellow-700',
  payment_verified: 'bg-blue-100 text-blue-700',
  processing: 'bg-purple-100 text-purple-700',
  shipped: 'bg-indigo-100 text-indigo-700',
  delivered: 'bg-green-100 text-green-700',
}

export default function Dashboard() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.role !== 'admin') { navigate('/'); return }
    api.get('/admin/dashboard').then(({ data }) => { setData(data); setLoading(false) }).catch(() => setLoading(false))
  }, [user])

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div></div>
  if (!data) return null

  const stats = [
    { icon: <FiShoppingBag size={24} />, label: 'Total Orders', value: data.totalOrders, color: 'bg-blue-500' },
    { icon: <FiDollarSign size={24} />, label: 'Revenue', value: `₹${Number(data.totalRevenue).toLocaleString('en-IN')}`, color: 'bg-green-500' },
    { icon: <FiUsers size={24} />, label: 'Customers', value: data.totalUsers, color: 'bg-purple-500' },
    { icon: <FiPackage size={24} />, label: 'Products', value: data.totalProducts, color: 'bg-orange-500' },
    { icon: <FiClock size={24} />, label: 'Pending Payments', value: data.pendingPayments, color: 'bg-yellow-500' },
    { icon: <FiStar size={24} />, label: 'Pending Reviews', value: data.pendingReviews, color: 'bg-pink-500' },
  ]

  return (
    <>
      <Helmet><title>Admin Dashboard | Dinesh Tex</title></Helmet>
      <div className="bg-maroon-900 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><h1 className="font-playfair text-gold-500 text-4xl">Admin Dashboard</h1></div></div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
          {stats.map((s, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-white p-6 rounded-sm shadow-md flex items-center gap-4">
              <div className={`${s.color} w-14 h-14 rounded-sm flex items-center justify-center text-white`}>{s.icon}</div>
              <div><p className="font-poppins text-gray-400 text-sm">{s.label}</p><p className="font-playfair text-maroon-900 text-2xl font-bold">{s.value}</p></div>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          <div className="lg:col-span-2 bg-white p-6 rounded-sm shadow-md">
            <h3 className="font-playfair text-maroon-900 text-xl mb-4">Recent Orders</h3>
            <div className="overflow-x-auto">
              <table className="w-full font-poppins text-sm">
                <thead><tr className="border-b border-gray-100"><th className="text-left py-3 text-gray-400 font-normal">Order</th><th className="text-left py-3 text-gray-400 font-normal">Customer</th><th className="text-left py-3 text-gray-400 font-normal">Amount</th><th className="text-left py-3 text-gray-400 font-normal">Status</th></tr></thead>
                <tbody>
                  {data.recentOrders?.slice(0, 8).map((order) => (
                    <tr key={order.id} className="border-b border-gray-50 hover:bg-gray-50">
                      <td className="py-3"><Link to="/admin/orders" className="text-maroon-900 hover:text-gold-600 font-medium">#{order.order_number}</Link></td>
                      <td className="py-3 text-gray-600">{order.customer_name}</td>
                      <td className="py-3 font-semibold">₹{Number(order.total).toLocaleString('en-IN')}</td>
                      <td className="py-3"><span className={`text-xs px-2 py-1 rounded-full capitalize ${statusColors[order.status] || 'bg-gray-100'}`}>{order.status?.replace(/_/g, ' ')}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white p-6 rounded-sm shadow-md">
            <h3 className="font-playfair text-maroon-900 text-xl mb-4 flex items-center gap-2"><FiBarChart2 /> Revenue Trend</h3>
            <div className="space-y-3">
              {data.monthlyRevenue?.slice(0, 6).map((m) => (
                <div key={m.month}>
                  <div className="flex justify-between font-poppins text-sm mb-1"><span className="text-gray-500">{m.month}</span><span className="font-semibold">₹{Number(m.revenue).toLocaleString('en-IN')}</span></div>
                  <div className="w-full h-2 bg-gray-100 rounded-full overflow-hidden"><div className="h-full bg-gold-gradient rounded-full" style={{ width: `${Math.min(100, (m.revenue / Math.max(...data.monthlyRevenue.map(x => x.revenue))) * 100)}%` }}></div></div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[
            { to: '/admin/products', label: 'Manage Products', icon: <FiPackage size={20} /> },
            { to: '/admin/orders', label: 'Manage Orders', icon: <FiShoppingBag size={20} /> },
            { to: '/admin/payments', label: 'Verify Payments', icon: <FiDollarSign size={20} /> },
            { to: '/admin/reviews', label: 'Moderate Reviews', icon: <FiStar size={20} /> },
          ].map((item) => (
            <Link key={item.to} to={item.to} className="bg-white p-6 rounded-sm shadow-md text-center hover:shadow-lg transition-shadow">
              <div className="w-12 h-12 bg-maroon-50 rounded-full flex items-center justify-center mx-auto mb-3 text-maroon-900">{item.icon}</div>
              <p className="font-poppins font-semibold text-sm text-maroon-900">{item.label}</p>
            </Link>
          ))}
        </div>
      </div>
    </>
  )
}
