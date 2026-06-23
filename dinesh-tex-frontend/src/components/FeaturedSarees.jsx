import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import api from '../utils/api'
import ProductCard from './ProductCard'

export default function FeaturedSarees() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    api.get('/products/featured').then(({ data }) => { setProducts(data); setLoading(false) }).catch(() => setLoading(false))
  }, [])

  return (
    <section className="py-24 bg-cream-50 bg-pattern relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="font-poppins text-gold-600 text-xs tracking-[0.3em] uppercase mb-3 block">Curated For You</span>
          <h2 className="section-title">Featured Collection</h2>
          <div className="gold-line"></div>
          <p className="font-poppins text-gray-400 text-center max-w-lg mx-auto">Handpicked masterpieces from our premium collection</p>
        </motion.div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="bg-white rounded-2xl overflow-hidden shadow-lg animate-pulse">
                <div className="aspect-[3/4] bg-gray-100"></div>
                <div className="p-5 space-y-3">
                  <div className="h-3 bg-gray-100 rounded-full w-1/3"></div>
                  <div className="h-4 bg-gray-100 rounded-full w-2/3"></div>
                  <div className="h-5 bg-gray-100 rounded-full w-1/4"></div>
                  <div className="h-12 bg-gray-100 rounded-xl"></div>
                </div>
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
          <Link to="/products?featured=true" className="btn-outline inline-flex items-center gap-2">
            View All Featured
          </Link>
        </motion.div>
      </div>
    </section>
  )
}
