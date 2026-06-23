import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../utils/api'
import ProductCard from './ProductCard'

export default function BestSellers() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/products/best-sellers').then(({ data }) => { setProducts(data); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  return (
    <section className="py-24 bg-maroon-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-maroon-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="font-poppins text-gold-500/60 text-xs tracking-[0.3em] uppercase mb-3 block">Most Loved</span>
          <h2 className="font-playfair text-4xl md:text-5xl text-gold-500 mb-3">Best Sellers</h2>
          <div className="w-20 h-1 bg-gold-gradient mx-auto mb-6 rounded-full" />
          <p className="font-poppins text-white/40 max-w-lg mx-auto">Our customers' all-time favorites</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white/5 rounded-2xl overflow-hidden animate-pulse border border-white/5">
                <div className="aspect-[3/4] bg-white/5"></div>
                <div className="p-5 space-y-3"><div className="h-3 bg-white/5 rounded-full w-1/3"></div><div className="h-4 bg-white/5 rounded-full w-2/3"></div><div className="h-5 bg-white/5 rounded-full w-1/4"></div></div>
              </div>
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.slice(0, 8).map((product, index) => (
              <motion.div key={product.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}

        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mt-14">
          <Link to="/products?best_seller=true" className="btn-gold inline-flex items-center gap-2">
            Shop Best Sellers
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
