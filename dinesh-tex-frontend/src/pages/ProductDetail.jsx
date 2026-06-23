import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiHeart, FiShoppingBag, FiChevronRight, FiStar, FiTruck, FiShield, FiRefreshCw } from 'react-icons/fi'
import api from '../utils/api'
import useAuthStore from '../store/authStore'
import useCartStore from '../store/cartStore'
import useWishlistStore from '../store/wishlistStore'

export default function ProductDetail() {
  const { slug } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [quantity, setQuantity] = useState(1)
  const [adding, setAdding] = useState(false)
  const [activeTab, setActiveTab] = useState('description')
  const { user } = useAuthStore()
  const { addToCart } = useCartStore()
  const { addToWishlist, removeFromWishlist, isWishlisted } = useWishlistStore()

  useEffect(() => {
    setLoading(true)
    api.get(`/products/${slug}`).then(({ data }) => { setProduct(data); setLoading(false) }).catch(() => setLoading(false))
  }, [slug])

  const handleAddToCart = async () => {
    if (!user) { window.location.href = '/login'; return }
    setAdding(true)
    await addToCart(product.id, quantity)
    setAdding(false)
  }

  if (loading) return <div className="min-h-[60vh] flex items-center justify-center"><div className="w-12 h-12 border-4 border-gold-500 border-t-transparent rounded-full animate-spin"></div></div>
  if (!product) return <div className="min-h-[60vh] flex items-center justify-center"><p className="font-playfair text-2xl text-gray-300">Product not found</p></div>

  const images = product.images?.length > 0 ? product.images : [{ image_url: null }]
  const discount = product.original_price ? Math.round(((product.original_price - product.price) / product.original_price) * 100) : 0

  return (
    <>
      <Helmet><title>{product.name} | Dinesh Tex</title></Helmet>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center gap-2 text-sm font-poppins text-gray-400 mb-6">
          <Link to="/" className="hover:text-maroon-900">Home</Link><FiChevronRight size={14} />
          <Link to="/products" className="hover:text-maroon-900">Products</Link><FiChevronRight size={14} />
          <Link to={`/products?category=${product.category_slug}`} className="hover:text-maroon-900">{product.category_name}</Link><FiChevronRight size={14} />
          <span className="text-maroon-900">{product.name}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="aspect-[3/4] bg-cream-50 rounded-sm overflow-hidden mb-4">
              {images[selectedImage]?.image_url ? (
                <img src={`${images[selectedImage].image_url}`} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-maroon-900 to-maroon-700"><span className="font-playfair text-gold-500/30 text-8xl">DT</span></div>
              )}
            </div>
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, i) => (
                <button key={i} onClick={() => setSelectedImage(i)} className={`aspect-square rounded-sm overflow-hidden border-2 ${i === selectedImage ? 'border-gold-500' : 'border-transparent'}`}>
                  {img.image_url ? <img src={`${img.image_url}`} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-maroon-900 flex items-center justify-center"><span className="text-gold-500/30 font-playfair">DT</span></div>}
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
            <div>
              <p className="font-poppins text-gold-600 text-sm tracking-wider uppercase">{product.category_name}</p>
              <h1 className="font-playfair text-3xl md:text-4xl text-maroon-900 mt-2">{product.name}</h1>
              <div className="flex items-center gap-2 mt-3">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => <FiStar key={s} size={16} className={s <= Math.round(product.rating || 0) ? 'text-gold-500 fill-gold-500' : 'text-gray-200'} />)}
                </div>
                <span className="font-poppins text-gray-400 text-sm">({product.review_count || 0} reviews)</span>
              </div>
            </div>

            <div className="flex items-baseline gap-3">
              <span className="font-poppins text-maroon-900 font-bold text-3xl">₹{Number(product.price).toLocaleString('en-IN')}</span>
              {product.original_price && <span className="font-poppins text-gray-400 text-lg line-through">₹{Number(product.original_price).toLocaleString('en-IN')}</span>}
              {discount > 0 && <span className="bg-red-100 text-red-600 font-poppins text-xs font-bold px-2 py-1 rounded">{discount}% OFF</span>}
            </div>

            <div className="grid grid-cols-2 gap-4 p-4 bg-cream-50 rounded-sm">
              {[
                ['Fabric', product.fabric],
                ['Color', product.color],
                ['Border', product.border_type],
                ['Blouse', product.blouse_color],
                ['Length', product.length],
                ['Width', product.width],
              ].filter(([, v]) => v).map(([label, value]) => (
                <div key={label}><p className="font-poppins text-gray-400 text-xs uppercase">{label}</p><p className="font-poppins text-maroon-900 text-sm font-medium">{value}</p></div>
              ))}
            </div>

            <p className="font-poppins text-gray-600 text-sm leading-relaxed">{product.description}</p>

            <div className="flex items-center gap-4">
              <div className="flex items-center border border-gray-200 rounded-sm">
                <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="px-4 py-3 font-poppins text-gray-600 hover:text-maroon-900 transition-colors">-</button>
                <span className="px-4 py-3 font-poppins font-semibold text-sm border-x border-gray-200">{quantity}</span>
                <button onClick={() => setQuantity(quantity + 1)} className="px-4 py-3 font-poppins text-gray-600 hover:text-maroon-900 transition-colors">+</button>
              </div>
              <button onClick={handleAddToCart} disabled={adding || product.stock < 1} className="flex-1 btn-primary flex items-center justify-center gap-2 py-4">
                <FiShoppingBag size={18} />{adding ? 'Adding...' : product.stock < 1 ? 'Out of Stock' : 'Add to Cart'}
              </button>
              <button onClick={() => user && (isWishlisted(product.id) ? removeFromWishlist(product.id) : addToWishlist(product.id))} className={`w-14 h-14 border-2 rounded-sm flex items-center justify-center transition-colors ${isWishlisted(product.id) ? 'border-red-500 bg-red-50 text-red-500' : 'border-gray-200 text-gray-400 hover:border-red-500 hover:text-red-500'}`}>
                <FiHeart size={20} fill={isWishlisted(product.id) ? 'currentColor' : 'none'} />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
              {[
                { icon: <FiTruck size={18} />, text: 'Free Shipping', sub: 'Orders above ₹5000' },
                { icon: <FiShield size={18} />, text: '100% Pure Silk', sub: 'Certified quality' },
                { icon: <FiRefreshCw size={18} />, text: 'Easy Returns', sub: '7-day return policy' },
              ].map((item, i) => (
                <div key={i} className="text-center">
                  <div className="w-10 h-10 bg-maroon-50 rounded-full flex items-center justify-center mx-auto mb-2 text-maroon-900">{item.icon}</div>
                  <p className="font-poppins text-maroon-900 text-xs font-semibold">{item.text}</p>
                  <p className="font-poppins text-gray-400 text-[10px]">{item.sub}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <div className="mt-16">
          <div className="flex border-b border-gray-200">
            {['description', 'reviews', '3d'].map((tab) => (
              <button key={tab} onClick={() => setActiveTab(tab)} className={`px-6 py-3 font-poppins text-sm capitalize border-b-2 transition-colors ${activeTab === tab ? 'border-gold-500 text-maroon-900 font-semibold' : 'border-transparent text-gray-400 hover:text-maroon-900'}`}>{tab === '3d' ? '3D View' : tab}</button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === 'description' && (
              <div className="font-poppins text-gray-600 text-sm leading-relaxed max-w-3xl">
                <p className="mb-4">{product.long_description || product.description || 'This is a premium quality silk saree from Dinesh Tex, handcrafted with care by skilled artisans in Kanchipuram, Tamil Nadu. Each saree is a masterpiece that reflects centuries of traditional weaving heritage.'}</p>
                <h4 className="font-playfair text-maroon-900 text-lg mb-2">Product Details</h4>
                <ul className="list-disc list-inside space-y-1">
                  <li>Authentic Kanchipuram silk</li>
                  <li>Traditional handwoven technique</li>
                  <li>Premium zari work</li>
                  <li>Includes matching blouse piece</li>
                  <li>Dry clean recommended</li>
                </ul>
              </div>
            )}
            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {product.reviews?.length > 0 ? product.reviews.map((review) => (
                  <div key={review.id} className="bg-white p-6 rounded-sm shadow-sm border border-gray-50">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="w-10 h-10 bg-maroon-900 rounded-full flex items-center justify-center"><span className="text-gold-500 text-xs font-bold">{review.user_name?.[0]}</span></div>
                      <div><p className="font-poppins font-semibold text-sm">{review.user_name}</p><div className="flex gap-1">{[1, 2, 3, 4, 5].map((s) => <FiStar key={s} size={12} className={s <= review.rating ? 'text-gold-500 fill-gold-500' : 'text-gray-200'} />)}</div></div>
                    </div>
                    <p className="font-poppins text-gray-600 text-sm">{review.comment}</p>
                  </div>
                )) : <p className="font-poppins text-gray-400 text-center py-8">No reviews yet. Be the first to review this product!</p>}
              </div>
            )}
            {activeTab === '3d' && (
              <div className="text-center py-12">
                <Link to="/3d-experience" className="btn-gold">Experience in 3D</Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </>
  )
}
