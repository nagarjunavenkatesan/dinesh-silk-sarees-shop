import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiTrash2, FiHeart, FiShoppingBag, FiArrowRight } from 'react-icons/fi'
import useCartStore from '../store/cartStore'

export default function Cart() {
  const { items, saved, subtotal, fetchCart, updateQuantity, removeFromCart, saveForLater } = useCartStore()

  useEffect(() => { fetchCart() }, [])

  const shipping = subtotal > 5000 ? 0 : 150
  const tax = Math.round(subtotal * 0.03)
  const total = subtotal + shipping + tax

  return (
    <>
      <Helmet><title>Shopping Cart | Dinesh Tex</title></Helmet>
      <div className="bg-maroon-900 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><h1 className="font-playfair text-gold-500 text-4xl">Shopping Cart</h1></div></div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20">
            <FiShoppingBag className="mx-auto text-gray-200 mb-4" size={64} />
            <p className="font-playfair text-2xl text-gray-300 mb-6">Your cart is empty</p>
            <Link to="/products" className="btn-primary">Start Shopping</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-4">
              {items.map((item) => (
                <motion.div key={item.id} layout className="flex gap-4 bg-white p-4 rounded-sm shadow-sm border border-gray-50">
                  <Link to={`/product/${item.slug}`} className="w-24 h-32 flex-shrink-0 rounded-sm overflow-hidden bg-cream-50">
                    {item.image ? <img src={`${item.image}`} alt={item.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center bg-maroon-900"><span className="font-playfair text-gold-500/30 text-xl">DT</span></div>}
                  </Link>
                  <div className="flex-1">
                    <Link to={`/product/${item.slug}`} className="font-playfair text-maroon-900 font-semibold hover:text-gold-600 transition-colors">{item.name}</Link>
                    <p className="font-poppins text-maroon-900 font-bold text-lg mt-1">₹{Number(item.price).toLocaleString('en-IN')}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <div className="flex items-center border border-gray-200 rounded-sm">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-gray-600 hover:text-maroon-900 text-sm">-</button>
                        <span className="px-3 py-1 text-sm font-semibold border-x border-gray-200">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-gray-600 hover:text-maroon-900 text-sm">+</button>
                      </div>
                      <button onClick={() => saveForLater(item.id)} className="text-gray-400 hover:text-gold-600 transition-colors" title="Save for later"><FiHeart size={16} /></button>
                      <button onClick={() => removeFromCart(item.id)} className="text-gray-400 hover:text-red-500 transition-colors" title="Remove"><FiTrash2 size={16} /></button>
                    </div>
                  </div>
                  <p className="font-poppins font-bold text-maroon-900">₹{Number(item.price * item.quantity).toLocaleString('en-IN')}</p>
                </motion.div>
              ))}
            </div>

            <div className="bg-white p-6 rounded-sm shadow-md h-fit sticky top-24">
              <h3 className="font-playfair text-maroon-900 text-xl mb-4">Order Summary</h3>
              <div className="space-y-3 pb-4 border-b border-gray-100">
                <div className="flex justify-between font-poppins text-sm"><span className="text-gray-500">Subtotal ({items.reduce((s, i) => s + i.quantity, 0)} items)</span><span>₹{subtotal.toLocaleString('en-IN')}</span></div>
                <div className="flex justify-between font-poppins text-sm"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? <span className="text-green-600">Free</span> : `₹${shipping}`}</span></div>
                <div className="flex justify-between font-poppins text-sm"><span className="text-gray-500">Tax (3%)</span><span>₹{tax.toLocaleString('en-IN')}</span></div>
              </div>
              <div className="flex justify-between font-poppins font-bold text-lg py-4"><span>Total</span><span className="text-maroon-900">₹{total.toLocaleString('en-IN')}</span></div>
              <Link to="/checkout" className="btn-gold w-full flex items-center justify-center gap-2 py-3">Proceed to Checkout <FiArrowRight size={16} /></Link>
              <Link to="/products" className="block text-center text-maroon-900 font-poppins text-sm mt-4 hover:text-gold-600">Continue Shopping</Link>
            </div>
          </div>
        )}

        {saved.length > 0 && (
          <div className="mt-12">
            <h3 className="font-playfair text-maroon-900 text-xl mb-6">Saved for Later</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {saved.map((item) => (
                <div key={item.id} className="flex gap-3 bg-white p-3 rounded-sm shadow-sm">
                  <div className="w-16 h-20 flex-shrink-0 rounded-sm overflow-hidden bg-cream-50">
                    {item.image ? <img src={`${item.image}`} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-maroon-900 flex items-center justify-center"><span className="font-playfair text-gold-500/30 text-xs">DT</span></div>}
                  </div>
                  <div className="flex-1">
                    <p className="font-poppins text-sm font-medium line-clamp-2">{item.name}</p>
                    <p className="font-poppins text-maroon-900 font-bold text-sm mt-1">₹{Number(item.price).toLocaleString('en-IN')}</p>
                    <button onClick={() => saveForLater(item.id)} className="font-poppins text-xs text-maroon-900 hover:text-gold-600 mt-1">Move to Cart</button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </>
  )
}
