import { motion } from 'framer-motion'
import { FiStar } from 'react-icons/fi'

const testimonials = [
  { id: 1, name: 'Priya Lakshmi', location: 'Chennai', rating: 5, comment: 'The Kanchipuram silk saree I bought for my daughter\'s wedding was absolutely stunning. The quality and craftsmanship are unmatched!', initials: 'PL', color: 'from-rose-500 to-pink-600' },
  { id: 2, name: 'Meenakshi R', location: 'Coimbatore', rating: 5, comment: 'Dinesh Tex has the most beautiful collection of traditional sarees. The temple border design is my favorite. Highly recommended!', initials: 'MR', color: 'from-violet-500 to-purple-600' },
  { id: 3, name: 'Kavitha Sundaram', location: 'Madurai', rating: 5, comment: 'I\'ve been buying from Dinesh Tex for years. Their soft silk sarees are so comfortable and elegant. Perfect for daily wear and special occasions.', initials: 'KS', color: 'from-amber-500 to-orange-600' },
  { id: 4, name: 'Lakshmi Devi', location: 'Salem', rating: 5, comment: 'Beautiful bridal collection! My wedding saree from Dinesh Tex received so many compliments. The gold zari work is exquisite.', initials: 'LD', color: 'from-emerald-500 to-teal-600' },
  { id: 5, name: 'Anitha Krishnan', location: 'Trichy', rating: 5, comment: 'The 3D experience on the website is amazing! I could see the saree from every angle before buying. The actual product matched perfectly.', initials: 'AK', color: 'from-blue-500 to-indigo-600' },
  { id: 6, name: 'Suganya Murugan', location: 'Erode', rating: 5, comment: 'Fast delivery and excellent packaging. The saree was exactly as shown in the pictures. Dinesh Tex is now my go-to for silk sarees.', initials: 'SM', color: 'from-rose-500 to-red-600' },
]

export default function Testimonials() {
  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute top-40 left-0 w-64 h-64 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="font-poppins text-gold-600 text-xs tracking-[0.3em] uppercase mb-3 block">Testimonials</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="gold-line"></div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((t, index) => (
            <motion.div key={t.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              whileHover={{ y: -4 }}
              className="bg-cream-50 p-8 rounded-2xl relative group border border-gray-50 hover:shadow-xl hover:shadow-gold-500/5 transition-all duration-300"
            >
              <div className="absolute top-6 right-6 opacity-10 group-hover:opacity-20 transition-opacity">
                <span className="text-gold-500 text-5xl font-playfair">"</span>
              </div>

              <div className="flex items-center gap-0.5 mb-4">
                {[1, 2, 3, 4, 5].map((star) => (
                  <FiStar key={star} size={14} className={star <= t.rating ? 'text-gold-500 fill-gold-500' : 'text-gray-200'} />
                ))}
              </div>

              <p className="font-poppins text-gray-500 text-sm leading-relaxed mb-6 italic">"{t.comment}"</p>

              <div className="flex items-center gap-3">
                <div className={`w-11 h-11 bg-gradient-to-br ${t.color} rounded-xl flex items-center justify-center shadow-lg`}>
                  <span className="font-poppins text-white text-xs font-bold">{t.initials}</span>
                </div>
                <div>
                  <p className="font-poppins font-semibold text-sm text-maroon-900">{t.name}</p>
                  <p className="font-poppins text-gray-400 text-xs">{t.location}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
