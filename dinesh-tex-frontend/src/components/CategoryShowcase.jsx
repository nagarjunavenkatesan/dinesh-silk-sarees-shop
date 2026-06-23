import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const categories = [
  { name: 'Kanchipuram Silk', slug: 'kanchipuram-silk', description: 'Authentic handwoven silk', gradient: 'from-maroon-900 via-maroon-800 to-red-900', emoji: '🪷' },
  { name: 'Bridal Collection', slug: 'bridal', description: 'Exquisite wedding sarees', gradient: 'from-red-900 via-rose-800 to-pink-900', emoji: '💍' },
  { name: 'Soft Silk', slug: 'soft-silk', description: 'Lightweight comfort', gradient: 'from-silk-800 via-amber-800 to-orange-900', emoji: '✨' },
  { name: 'Temple Border', slug: 'temple-border', description: 'Traditional temple motifs', gradient: 'from-gold-800 via-amber-900 to-yellow-900', emoji: '🏛️' },
  { name: 'Party Wear', slug: 'party-wear', description: 'Elegant celebrations', gradient: 'from-purple-900 via-violet-800 to-indigo-900', emoji: '🎉' },
  { name: 'Festival Collection', slug: 'festival', description: 'Festive special designs', gradient: 'from-emerald-900 via-teal-800 to-cyan-900', emoji: '🪔' },
]

export default function CategoryShowcase() {
  return (
    <section className="py-24 bg-cream-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="font-poppins text-gold-600 text-xs tracking-[0.3em] uppercase mb-3 block">Browse By</span>
          <h2 className="section-title">Our Collections</h2>
          <div className="gold-line"></div>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 sm:gap-6">
          {categories.map((cat, index) => (
            <motion.div key={cat.slug}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
            >
              <Link to={`/products?category=${cat.slug}`}
                className={`group relative block aspect-[4/5] rounded-2xl overflow-hidden bg-gradient-to-br ${cat.gradient} shadow-xl hover:shadow-2xl transition-all duration-500 hover:-translate-y-1`}>
                <div className="absolute inset-0 bg-white/0 group-hover:bg-white/5 transition-colors duration-500" />
                <div className="absolute top-4 right-4 text-3xl opacity-20 group-hover:opacity-40 transition-opacity group-hover:scale-110 transform duration-500">
                  {cat.emoji}
                </div>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                  <div className="w-16 h-16 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 group-hover:bg-white/20 transition-all duration-300">
                    <span className="text-3xl">{cat.emoji}</span>
                  </div>
                  <h3 className="font-playfair text-white text-xl md:text-2xl font-bold mb-2">{cat.name}</h3>
                  <p className="font-poppins text-white/60 text-sm mb-4">{cat.description}</p>
                  <span className="font-poppins text-gold-400 text-xs uppercase tracking-widest border-b border-gold-400/30 pb-1 group-hover:border-gold-400 transition-colors">
                    Explore →
                  </span>
                </div>
                <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent" />
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
