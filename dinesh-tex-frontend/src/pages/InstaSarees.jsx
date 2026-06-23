import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion, AnimatePresence } from 'framer-motion'
import { FiHeart, FiShoppingBag, FiEye, FiChevronRight, FiClock, FiStar, FiArrowRight, FiX } from 'react-icons/fi'
import useCartStore from '../store/cartStore'
import useWishlistStore from '../store/wishlistStore'
import api from '../utils/api'
import toast from 'react-hot-toast'

function QuickView({ product, onClose }) {
  const { addToCart } = useCartStore()

  if (!product) return null

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center p-4" onClick={onClose}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" />
      <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.9, opacity: 0 }}
        className="relative bg-maroon-950 rounded-3xl border border-gold-500/10 shadow-2xl max-w-lg w-full overflow-hidden" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-4 right-4 z-10 w-8 h-8 bg-black/50 rounded-full flex items-center justify-center text-white/60 hover:text-white">
          <FiX size={16} />
        </button>

        <div className="relative h-72 bg-maroon-900 overflow-hidden">
          {product.image ? (
            <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center">
              <div className="text-center">
                <div className="text-6xl mb-2">🪷</div>
                <p className="text-gold-500/40 font-poppins text-sm">{product.name}</p>
              </div>
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-gradient-to-t from-maroon-950 to-transparent" />
        </div>

        <div className="p-6">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-playfair text-gold-500 text-xl">{product.name}</h3>
              <p className="font-poppins text-white/40 text-xs mt-1">{product.category}</p>
            </div>
            <div className="text-right">
              <p className="font-playfair text-gold-400 text-xl font-bold">₹{product.price?.toLocaleString()}</p>
              {product.original_price && product.original_price > product.price && (
                <p className="font-poppins text-white/30 text-xs line-through">₹{product.original_price?.toLocaleString()}</p>
              )}
            </div>
          </div>

          <p className="font-poppins text-white/50 text-sm leading-relaxed mb-4">
            {product.description || product.short_description || 'Premium quality silk saree handcrafted by skilled artisans.'}
          </p>

          <div className="flex items-center gap-2 mb-4">
            {[...Array(5)].map((_, i) => (
              <FiStar key={i} size={14} className={i < (product.rating || 4) ? 'text-gold-500 fill-gold-500' : 'text-white/10'} />
            ))}
            <span className="font-poppins text-white/30 text-xs ml-1">({product.review_count || 0} reviews)</span>
          </div>

          <div className="flex gap-3">
            <button onClick={() => { addToCart(product.id); toast.success('Added to cart!'); onClose() }}
              className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-poppins font-bold text-maroon-900 transition-all hover:scale-[1.02]"
              style={{ background: 'linear-gradient(135deg, #FFD700, #FFC107, #B8860B)' }}>
              <FiShoppingBag size={16} /> Add to Cart
            </button>
            <Link to={`/product/${product.slug || product.id}`}
              className="flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-poppins text-gold-300 border border-gold-500/20 hover:bg-gold-500/5 transition-all">
              <FiEye size={16} /> View
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

function SareeCard({ product, index, onQuickView }) {
  const { addToCart } = useCartStore()
  const { toggleWishlist, isInWishlist } = useWishlistStore()
  const liked = isInWishlist?.(product.id) || false

  const discount = product.original_price && product.original_price > product.price
    ? Math.round((1 - product.price / product.original_price) * 100) : 0

  return (
    <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      className="group relative bg-maroon-950/50 rounded-2xl border border-gold-500/5 overflow-hidden hover:border-gold-500/20 transition-all duration-500 hover:shadow-xl hover:shadow-gold-500/5">

      <div className="relative aspect-[3/4] overflow-hidden bg-maroon-900">
        {product.image ? (
          <img src={product.image} alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <div className="text-center">
              <div className="text-5xl mb-2">🪷</div>
              <p className="text-gold-500/30 font-poppins text-xs">{product.name}</p>
            </div>
          </div>
        )}

        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

        {discount > 0 && (
          <div className="absolute top-3 left-3 px-2.5 py-1 bg-red-500 rounded-lg">
            <span className="font-poppins text-white text-xs font-bold">-{discount}%</span>
          </div>
        )}

        <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <button onClick={(e) => { e.stopPropagation(); toggleWishlist?.(product.id) }}
            className={`w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-sm transition-all ${liked ? 'bg-red-500 text-white' : 'bg-black/40 text-white/70 hover:bg-red-500 hover:text-white'}`}>
            <FiHeart size={15} fill={liked ? 'currentColor' : 'none'} />
          </button>
          <button onClick={(e) => { e.stopPropagation(); onQuickView(product) }}
            className="w-9 h-9 rounded-full bg-black/40 backdrop-blur-sm flex items-center justify-center text-white/70 hover:bg-gold-500 hover:text-maroon-900 transition-all">
            <FiEye size={15} />
          </button>
        </div>

        <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
          <button onClick={() => { addToCart(product.id); toast.success('Added to cart!') }}
            className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl font-poppins text-sm font-bold text-maroon-900 transition-all hover:scale-[1.02]"
            style={{ background: 'linear-gradient(135deg, #FFD700, #FFC107)' }}>
            <FiShoppingBag size={14} /> Add to Cart
          </button>
        </div>
      </div>

      <Link to={`/product/${product.slug || product.id}`} className="block p-4">
        <div className="flex items-center gap-1 mb-1.5">
          {[...Array(5)].map((_, i) => (
            <FiStar key={i} size={10} className={i < (product.rating || 4) ? 'text-gold-500 fill-gold-500' : 'text-white/10'} />
          ))}
          <span className="font-poppins text-white/20 text-[10px] ml-1">({product.review_count || 0})</span>
        </div>
        <h3 className="font-playfair text-gold-500 text-sm leading-tight line-clamp-1">{product.name}</h3>
        <p className="font-poppins text-white/30 text-[10px] mt-0.5 line-clamp-1">{product.category}</p>
        <div className="flex items-center gap-2 mt-2">
          <span className="font-playfair text-gold-400 font-bold">₹{product.price?.toLocaleString()}</span>
          {product.original_price && product.original_price > product.price && (
            <span className="font-poppins text-white/20 text-xs line-through">₹{product.original_price?.toLocaleString()}</span>
          )}
        </div>
      </Link>
    </motion.div>
  )
}

export default function InstaSarees() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [quickView, setQuickView] = useState(null)

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await api.get('/products?limit=12')
        setProducts(data.products || data || [])
      } catch (err) {
        console.error(err)
      } finally {
        setLoading(false)
      }
    }
    fetchProducts()
  }, [])

  return (
    <>
      <Helmet><title>InstaSarees — Quick Shop | Dinesh Tex</title></Helmet>

      <div className="bg-maroon-950 py-12 relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />
        <div className="absolute top-10 right-10 w-60 h-60 bg-gold-500/5 rounded-full blur-3xl" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 text-center relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-gold-500/10 rounded-full border border-gold-500/20 mb-4">
            <FiClock size={12} className="text-gold-500" />
            <span className="font-poppins text-gold-500 text-xs tracking-wider uppercase">Quick Shop</span>
          </div>
          <h1 className="font-playfair text-gold-500 text-4xl md:text-5xl mb-3">InstaSarees</h1>
          <div className="w-20 h-1 bg-gold-gradient mx-auto mb-4 rounded-full" />
          <p className="font-poppins text-white/40 text-sm max-w-lg mx-auto">
            Explore our handpicked collection. Tap to view details and shop instantly.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="aspect-[3/4] bg-maroon-900 rounded-2xl mb-3" />
                <div className="h-4 bg-maroon-900 rounded w-3/4 mb-2" />
                <div className="h-3 bg-maroon-900 rounded w-1/2" />
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {products.map((product, i) => (
              <SareeCard key={product.id} product={product} index={i} onQuickView={setQuickView} />
            ))}
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="text-center py-20">
            <div className="text-6xl mb-4">🪷</div>
            <p className="font-playfair text-gold-500 text-xl">No sarees found</p>
            <p className="font-poppins text-white/30 text-sm mt-2">Check back soon for new arrivals</p>
          </div>
        )}

        {!loading && products.length > 0 && (
          <div className="text-center mt-10">
            <Link to="/products"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-poppins font-bold text-maroon-900 transition-all hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FFD700, #FFC107, #B8860B)' }}>
              View All Collections <FiArrowRight size={16} />
            </Link>
          </div>
        )}
      </div>

      <AnimatePresence>
        {quickView && <QuickView product={quickView} onClose={() => setQuickView(null)} />}
      </AnimatePresence>
    </>
  )
}
