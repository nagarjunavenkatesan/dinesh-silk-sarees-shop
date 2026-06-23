import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiChevronRight } from 'react-icons/fi'
import api from '../utils/api'

const statusSteps = ['pending_verification', 'payment_verified', 'processing', 'shipped', 'delivered']

export default function OrderDetail() {
  const { id } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get(`/orders/${id}`).then(({ data }) => { setOrder(data); setLoading(false) }).catch(() => setLoading(false))
  }, [id])

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div></div>
  if (!order) return <div className="min-h-[60vh] flex items-center justify-center"><p className="font-playfair text-2xl text-gray-300">Order not found</p></div>

  const currentStep = statusSteps.indexOf(order.status)

  return (
    <>
      <Helmet><title>Order #{order.order_number} | Dinesh Tex</title></Helmet>
      <div className="max-w-5xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-sm font-poppins text-gray-400 mb-6">
          <Link to="/orders" className="hover:text-maroon-900">Orders</Link><FiChevronRight size={14} />
          <span className="text-maroon-900">#{order.order_number}</span>
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white p-8 rounded-sm shadow-md mb-8">
          <div className="flex flex-col sm:flex-row justify-between gap-4 mb-8">
            <div>
              <h1 className="font-playfair text-maroon-900 text-2xl">Order #{order.order_number}</h1>
              <p className="font-poppins text-gray-400 text-sm mt-1">Placed on {new Date(order.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</p>
            </div>
            <span className="font-poppins text-sm px-4 py-2 rounded-full bg-maroon-50 text-maroon-900 font-semibold capitalize self-start">{order.status?.replace(/_/g, ' ')}</span>
          </div>

          <div className="flex items-center justify-between mb-8 px-4">
            {statusSteps.map((step, i) => (
              <div key={step} className="flex flex-col items-center flex-1">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold ${i <= currentStep ? 'bg-gold-500 text-maroon-900' : 'bg-gray-200 text-gray-400'}`}>{i + 1}</div>
                <p className={`font-poppins text-[10px] mt-2 text-center capitalize ${i <= currentStep ? 'text-maroon-900 font-semibold' : 'text-gray-400'}`>{step.replace(/_/g, ' ')}</p>
                {i < statusSteps.length - 1 && <div className={`absolute h-0.5 w-full ${i < currentStep ? 'bg-gold-500' : 'bg-gray-200'}`}></div>}
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-6">
            <h3 className="font-playfair text-maroon-900 text-lg mb-4">Order Items</h3>
            {order.items?.map((item) => (
              <div key={item.id} className="flex items-center gap-4 py-3 border-b border-gray-50">
                <div className="w-16 h-20 rounded-sm overflow-hidden bg-cream-50 flex-shrink-0">
                  {item.image ? <img src={`${item.image}`} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-maroon-900 flex items-center justify-center"><span className="font-playfair text-gold-500/30 text-xs">DT</span></div>}
                </div>
                <div className="flex-1">
                  <Link to={`/product/${item.slug}`} className="font-poppins font-semibold text-sm text-maroon-900 hover:text-gold-600">{item.product_name}</Link>
                  <p className="font-poppins text-gray-400 text-xs">Qty: {item.quantity}</p>
                </div>
                <p className="font-poppins font-bold text-maroon-900">₹{Number(item.price * item.quantity).toLocaleString('en-IN')}</p>
              </div>
            ))}
          </div>

          <div className="border-t border-gray-100 pt-6 mt-4 space-y-2">
            <div className="flex justify-between font-poppins text-sm"><span className="text-gray-500">Subtotal</span><span>₹{Number(order.subtotal).toLocaleString('en-IN')}</span></div>
            <div className="flex justify-between font-poppins text-sm"><span className="text-gray-500">Shipping</span><span>{order.shipping_cost === 0 ? 'Free' : `₹${Number(order.shipping_cost).toLocaleString('en-IN')}`}</span></div>
            <div className="flex justify-between font-poppins text-sm"><span className="text-gray-500">Tax</span><span>₹{Number(order.tax).toLocaleString('en-IN')}</span></div>
            <div className="flex justify-between font-poppins font-bold text-lg border-t border-gray-200 pt-2"><span>Total</span><span className="text-maroon-900">₹{Number(order.total).toLocaleString('en-IN')}</span></div>
          </div>
        </motion.div>

        {order.payments?.length > 0 && (
          <div className="bg-white p-6 rounded-sm shadow-md">
            <h3 className="font-playfair text-maroon-900 text-lg mb-4">Payment Info</h3>
            {order.payments.map((p) => (
              <div key={p.id} className="flex items-center gap-4">
                {p.screenshot && <img src={`${p.screenshot}`} alt="Payment" className="w-24 h-24 object-cover rounded-sm" />}
                <div><p className="font-poppins text-sm">Method: {p.qr_used || 'QR'}</p><p className={`font-poppins text-sm font-semibold capitalize ${p.status === 'verified' ? 'text-green-600' : p.status === 'rejected' ? 'text-red-600' : 'text-yellow-600'}`}>{p.status}</p></div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  )
}
