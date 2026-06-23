import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiHeart, FiShoppingBag, FiTrash2 } from 'react-icons/fi'
import useWishlistStore from '../store/wishlistStore'
import useCartStore from '../store/cartStore'

export default function Wishlist() {
  const { items, fetchWishlist, removeFromWishlist } = useWishlistStore()
  const { addToCart } = useCartStore()

  useEffect(() => { fetchWishlist() }, [])

  return (
    <>
      <Helmet><title>Wishlist | Dinesh Tex</title></Helmet>
      <div className="bg-maroon-900 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><h1 className="font-playfair text-gold-500 text-4xl">My Wishlist</h1></div></div>
      <div className="max-w-7xl mx-auto px-4 py-12">
        {items.length === 0 ? (
          <div className="text-center py-20"><FiHeart className="mx-auto text-gray-200 mb-4" size={64} /><p className="font-playfair text-2xl text-gray-300 mb-6">Your wishlist is empty</p><Link to="/products" className="btn-primary">Explore Collection</Link></div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((item, i) => (
              <motion.div key={item.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }} className="bg-white rounded-sm shadow-md overflow-hidden group">
                <Link to={`/product/${item.slug}`} className="block aspect-[3/4] overflow-hidden bg-cream-50">
                  {item.image ? <img src={`${item.image}`} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" /> : <div className="w-full h-full flex items-center justify-center bg-maroon-900"><span className="font-playfair text-gold-500/30 text-5xl">DT</span></div>}
                </Link>
                <div className="p-4">
                  <Link to={`/product/${item.slug}`} className="font-playfair text-maroon-900 font-semibold text-sm hover:text-gold-600 line-clamp-2">{item.name}</Link>
                  <p className="font-poppins text-maroon-900 font-bold mt-2">₹{Number(item.price).toLocaleString('en-IN')}</p>
                  <div className="flex gap-2 mt-3">
                    <button onClick={() => addToCart(item.product_id)} className="flex-1 btn-primary text-xs py-2 flex items-center justify-center gap-1"><FiShoppingBag size={12} /> Add to Cart</button>
                    <button onClick={() => removeFromWishlist(item.product_id)} className="w-10 h-10 border border-gray-200 rounded-sm flex items-center justify-center text-gray-400 hover:text-red-500 hover:border-red-500 transition-colors"><FiTrash2 size={14} /></button>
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
