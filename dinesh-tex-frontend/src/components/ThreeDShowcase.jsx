import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FiArrowRight } from 'react-icons/fi'
import { MiniSareeCanvas } from './SilkSaree3D'

export default function ThreeDShowcase() {
  return (
    <section className="py-24 bg-maroon-950 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute top-20 right-20 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-20 w-72 h-72 bg-maroon-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="space-y-8">
            <div>
              <span className="font-poppins text-gold-500/60 text-xs tracking-[0.3em] uppercase mb-3 block">Interactive Experience</span>
              <h2 className="font-playfair text-4xl md:text-5xl text-gold-500 mb-4 leading-tight">
                View in <span className="text-gradient-neon">360° 3D</span>
              </h2>
              <p className="font-poppins text-white/40 leading-relaxed max-w-lg">
                Experience our silk sarees like never before. Rotate, zoom, and explore every intricate detail of our handwoven masterpieces in stunning 3D.
              </p>
            </div>

            <div className="space-y-4">
              {['Interactive 360° rotation', 'Realistic silk material rendering', 'Change colors & designs instantly', 'Premium lighting & shadows'].map((feature, i) => (
                <motion.div key={i} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-gold-500/10 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-gold-500 rounded-full" />
                  </div>
                  <span className="font-poppins text-white/60 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>

            <Link to="/3d-experience" className="btn-gold inline-flex items-center gap-3 text-base px-10 py-4">
              <span>Launch 3D Experience</span>
              <FiArrowRight size={18} />
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }}
            className="relative h-[400px] md:h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-gold-500/5 to-maroon-500/10 rounded-3xl border border-white/5 overflow-hidden">
              <MiniSareeCanvas />
            </div>
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-gold-500/10 rounded-full blur-2xl animate-pulse-glow" />
            <div className="absolute -bottom-4 -left-4 w-24 h-24 bg-maroon-500/10 rounded-full blur-2xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
