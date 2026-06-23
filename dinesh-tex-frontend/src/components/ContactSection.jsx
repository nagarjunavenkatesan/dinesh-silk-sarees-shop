import { useState } from 'react'
import { motion } from 'framer-motion'
import { FiPhone, FiMail, FiMapPin, FiSend, FiMessageSquare } from 'react-icons/fi'
import toast from 'react-hot-toast'

export default function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' })
  const [loading, setLoading] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault(); setLoading(true)
    setTimeout(() => { toast.success('Message sent! We will get back to you soon.'); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); setLoading(false) }, 1000)
  }

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gold-500/20 to-transparent" />
      <div className="absolute top-40 right-0 w-72 h-72 bg-gold-500/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <span className="font-poppins text-gold-600 text-xs tracking-[0.3em] uppercase mb-3 block">Get In Touch</span>
          <h2 className="section-title">Contact Us</h2>
          <div className="gold-line"></div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="space-y-4">
            {[
              { icon: <FiPhone size={20} />, title: 'Call Us', info: '+91 91508 12605', sub: 'Mon - Sat, 10AM - 8PM', color: 'from-rose-500 to-pink-600' },
              { icon: <FiMail size={20} />, title: 'Email Us', info: 'dineshtextilesbv@gmail.com', sub: 'We reply within 24 hours', color: 'from-violet-500 to-purple-600' },
              { icon: <FiMapPin size={20} />, title: 'Visit Us', info: '11/181 Conductor Raju Street, Rangapuram, Kondalampatti', sub: 'Salem 636010, Tamil Nadu', color: 'from-emerald-500 to-teal-600' },
            ].map((item, i) => (
              <motion.div key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                whileHover={{ y: -2 }}
                className="flex items-start gap-4 p-5 bg-cream-50 rounded-2xl border border-gray-50 hover:shadow-lg transition-all duration-300"
              >
                <div className={`w-12 h-12 bg-gradient-to-br ${item.color} rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-lg`}>
                  {item.icon}
                </div>
                <div>
                  <h4 className="font-poppins font-semibold text-sm text-maroon-900">{item.title}</h4>
                  <p className="font-poppins text-gray-700 text-sm">{item.info}</p>
                  <p className="font-poppins text-gray-400 text-xs">{item.sub}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="lg:col-span-2 bg-cream-50 p-8 rounded-2xl border border-gray-50">
            <div className="flex items-center gap-2 mb-6">
              <FiMessageSquare className="text-gold-500" size={20} />
              <h3 className="font-playfair text-maroon-900 text-xl">Send us a message</h3>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="text" placeholder="Your Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
                <input type="email" placeholder="Email Address" required value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input type="tel" placeholder="Phone Number" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" />
                <input type="text" placeholder="Subject" required value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="input-field" />
              </div>
              <textarea placeholder="Your Message" rows={5} required value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="input-field resize-none"></textarea>
              <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} type="submit" disabled={loading}
                className="btn-primary flex items-center gap-2 w-full justify-center">
                <FiSend size={16} />{loading ? 'Sending...' : 'Send Message'}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
