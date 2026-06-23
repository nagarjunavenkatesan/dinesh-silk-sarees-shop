import { Link } from 'react-router-dom'
import { motion, useScroll, useTransform } from 'framer-motion'
import { FiArrowRight, FiPlay, FiChevronDown } from 'react-icons/fi'

export default function Hero() {
  const { scrollY } = useScroll()
  const y = useTransform(scrollY, [0, 500], [0, 150])
  const opacity = useTransform(scrollY, [0, 400], [1, 0])

  return (
    <section className="relative min-h-screen overflow-hidden bg-maroon-950">

      <div className="absolute inset-0 w-full h-full" style={{ zIndex: 0 }}>
        <img
          src="/pallakku.gif"
          alt="Traditional Pallakku"
          className="absolute top-0 left-0 w-full h-full sm:object-cover"
          style={{
            objectFit: 'cover',
            objectPosition: 'center center',
            minHeight: '100%',
            minWidth: '100%',
          }}
        />
      </div>

      <div className="absolute inset-0" style={{
        background: 'linear-gradient(135deg, rgba(8,3,3,0.9) 0%, rgba(8,3,3,0.5) 40%, rgba(8,3,3,0.15) 65%, transparent 100%)',
        zIndex: 1
      }} />

      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse at center, transparent 30%, rgba(8,3,3,0.4) 100%)',
        zIndex: 1
      }} />

      <motion.div style={{ y, opacity }} className="relative flex items-center min-h-screen max-w-7xl mx-auto px-4 sm:px-6" >
        <div className="py-32 max-w-xl" style={{ zIndex: 5 }}>
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-sm border border-gold-500/30 rounded-full text-gold-300 font-poppins text-xs tracking-[0.25em] uppercase">
              <span className="w-2 h-2 bg-gold-500 rounded-full" style={{ animation: 'pulseGlow 2s ease-in-out infinite' }} />
              Premium Kanchipuram Silk
            </span>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4 }} className="mt-6">
            <h1 className="font-playfair text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.9]">
              <span style={{ background: 'linear-gradient(135deg, #FFD700, #FFF8DC, #FFD700)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Dinesh</span>
              <br />
              <span style={{ background: 'linear-gradient(135deg, #FFD700, #B8860B)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Tex</span>
            </h1>
          </motion.div>

          <motion.div initial={{ width: 0 }} animate={{ width: 80 }} transition={{ duration: 1, delay: 0.8 }}
            className="h-1 rounded-full mt-6" style={{ background: 'linear-gradient(135deg, #FFD700, #B8860B)' }} />

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1 }}
            className="font-playfair text-xl md:text-2xl text-gold-200/80 italic mt-6 max-w-lg">
            Tradition Woven with Elegance
          </motion.p>

          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.2 }}
            className="font-poppins text-white/50 text-sm md:text-base mt-4 max-w-lg leading-relaxed">
            Every saree tells a story of centuries-old Tamil Nadu handloom tradition. Skilled artisans weave magic with silk and gold on traditional pit looms.
          </motion.p>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.4 }}
            className="flex flex-wrap items-center gap-4 mt-8">
            <Link to="/products"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-poppins font-bold text-maroon-900 transition-all duration-300 shadow-xl hover:shadow-gold-400/40 hover:scale-105"
              style={{ background: 'linear-gradient(135deg, #FFD700, #FFC107, #B8860B)' }}>
              <span>Explore Collection</span>
              <FiArrowRight size={18} />
            </Link>
            <Link to="/3d-experience"
              className="inline-flex items-center gap-2 px-10 py-4 rounded-xl font-poppins font-medium border-2 border-gold-500/30 hover:border-gold-400 text-gold-300 hover:text-gold-200 transition-all duration-300 backdrop-blur-sm">
              <FiPlay size={16} /> 3D Experience
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.8 }}
            className="flex items-center gap-8 mt-10">
            {[
              { num: '39+', label: 'Years Heritage' },
              { num: '50K+', label: 'Happy Customers' },
              { num: '100%', label: 'Pure Silk' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <p className="font-playfair text-gold-400 text-2xl md:text-3xl font-bold">{stat.num}</p>
                <p className="font-poppins text-white/40 text-[10px] uppercase tracking-widest">{stat.label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </motion.div>

      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2" style={{ zIndex: 5 }}>
        <div className="flex flex-col items-center gap-2">
          <span className="font-poppins text-white/40 text-[10px] uppercase tracking-widest">Scroll to explore</span>
          <FiChevronDown className="text-gold-500/50" size={24} />
        </div>
      </motion.div>
    </section>
  )
}
