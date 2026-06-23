import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiHeart, FiShoppingBag, FiEye, FiStar } from 'react-icons/fi'
import useAuthStore from '../store/authStore'
import useCartStore from '../store/cartStore'
import useWishlistStore from '../store/wishlistStore'

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false)
  const [adding, setAdding] = useState(false)
  const [hovered, setHovered] = useState(false)
  const { user } = useAuthStore()
  const { addToCart } = useCartStore()
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlistStore()
  const wishlisted = isWishlisted(product.id)
  const discount = product.original_price ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : 0

  const handleAddToCart = async (e) => {
    e.preventDefault(); e.stopPropagation()
    if (!user) { window.location.href = '/login'; return }
    setAdding(true); await addToCart(product.id); setAdding(false)
  }

  const handleWishlist = async (e) => {
    e.preventDefault(); e.stopPropagation()
    if (!user) { window.location.href = '/login'; return }
    if (wishlisted) await removeFromWishlist(product.id)
    else await addToWishlist(product.id)
  }

  return (
    <motion.div
      whileHover={{ y: -6 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="group bg-white rounded-2xl overflow-hidden shadow-lg shadow-black/5 card-hover border border-gray-50"
    >
      <Link to={`/product/${product.slug}`}>
        <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
          {product.primary_image && !imgError ? (
            <img src={product.primary_image} alt={product.name}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
              onError={() => setImgError(true)} />
          ) : (
            <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-maroon-900 via-maroon-800 to-maroon-900">
              <div className="text-center">
                <span className="font-playfair text-gold-500/20 text-7xl block">DT</span>
                <span className="font-poppins text-gold-500/20 text-xs tracking-[0.3em] uppercase">Silk Saree</span>
              </div>
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

          {discount > 0 && (
            <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-[10px] font-poppins font-bold px-3 py-1.5 rounded-full shadow-lg">
              -{discount}%
            </motion.span>
          )}
          {product.is_new_arrival && (
            <span className="absolute top-3 right-3 bg-gradient-to-r from-emerald-500 to-teal-500 text-white text-[10px] font-poppins font-bold px-3 py-1.5 rounded-full shadow-lg">
              NEW
            </span>
          )}

          <motion.div animate={{ opacity: hovered ? 1 : 0, x: hovered ? 0 : 10 }}
            className="absolute right-3 top-14 flex flex-col gap-2">
            <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={handleWishlist}
              className={`w-10 h-10 rounded-xl flex items-center justify-center shadow-xl backdrop-blur-sm transition-colors ${wishlisted ? 'bg-red-500 text-white' : 'bg-white/90 text-gray-600 hover:bg-red-500 hover:text-white'}`}>
              <FiHeart size={16} fill={wishlisted ? 'currentColor' : 'none'} />
            </motion.button>
            <Link to={`/product/${product.slug}`}
              className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-sm text-gray-600 flex items-center justify-center shadow-xl hover:bg-maroon-900 hover:text-white transition-colors">
              <FiEye size={16} />
            </Link>
          </motion.div>
        </div>

        <div className="p-5">
          <p className="font-poppins text-[10px] text-gold-600 uppercase tracking-[0.2em] mb-1.5">{product.category_name || 'Silk Saree'}</p>
          <h3 className="font-playfair text-maroon-900 font-semibold text-sm mb-2 line-clamp-2 group-hover:text-gold-600 transition-colors leading-snug">{product.name}</h3>
          <div className="flex items-center gap-0.5 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <FiStar key={star} size={12} className={star <= Math.round(product.rating || 0) ? 'text-gold-500 fill-gold-500' : 'text-gray-200'} />
            ))}
            <span className="font-poppins text-gray-300 text-[10px] ml-1">({product.review_count || 0})</span>
          </div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="font-poppins text-maroon-900 font-bold text-lg">₹{Number(product.price).toLocaleString('en-IN')}</span>
            {product.original_price && <span className="font-poppins text-gray-300 text-sm line-through">₹{Number(product.original_price).toLocaleString('en-IN')}</span>}
          </div>
          <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
            onClick={handleAddToCart} disabled={adding}
            className="w-full bg-maroon-900 hover:bg-maroon-800 text-white font-poppins font-medium text-xs py-3 rounded-xl flex items-center justify-center gap-2 transition-all shadow-lg shadow-maroon-900/20 hover:shadow-maroon-900/30 disabled:opacity-50">
            <FiShoppingBag size={14} />
            {adding ? 'Adding...' : 'Add to Cart'}
          </motion.button>
        </div>
      </Link>
    </motion.div>
  )
}
