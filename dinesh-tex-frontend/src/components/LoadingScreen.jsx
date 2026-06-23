import { motion } from 'framer-motion'

export default function LoadingScreen() {
  return (
    <div className="min-h-[60vh] flex flex-col items-center justify-center bg-cream-50">
      <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.8 }}
        className="relative w-24 h-24 mb-8">
        <div className="absolute inset-0 border-4 border-gold-200 rounded-2xl"></div>
        <div className="absolute inset-0 border-4 border-gold-500 rounded-2xl border-t-transparent animate-spin"></div>
        <div className="absolute inset-3 border-4 border-maroon-200 rounded-xl"></div>
        <div className="absolute inset-3 border-4 border-maroon-900 rounded-xl border-b-transparent animate-spin" style={{ animationDirection: 'reverse', animationDuration: '1.5s' }}></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="font-playfair text-gold-500 text-xl font-bold">D</span>
        </div>
      </motion.div>
      <motion.h3 initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}
        className="font-playfair text-xl text-maroon-900 mb-2">Dinesh Tex</motion.h3>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
        className="font-poppins text-sm text-gold-600 tracking-widest uppercase">Loading Elegance...</motion.p>
    </div>
  )
}
