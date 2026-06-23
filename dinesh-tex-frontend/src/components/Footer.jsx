import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FiMail, FiPhone, FiMapPin, FiInstagram, FiFacebook, FiTwitter, FiArrowRight, FiYoutube } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer className="bg-maroon-950 text-white relative overflow-hidden">
      <div className="absolute top-0 left-0 w-96 h-96 bg-gold-500/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-maroon-500/10 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />

      <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-20 pb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div className="space-y-6">
              <Link to="/" className="flex items-center gap-3 group">
                <div className="w-12 h-12 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg shadow-gold-500/20 group-hover:shadow-gold-500/40 transition-shadow">
                  <span className="font-playfair text-maroon-900 font-bold text-xl">D</span>
                </div>
                <div>
                  <h3 className="font-playfair text-gold-500 text-xl font-bold">Dinesh Tex</h3>
                  <p className="text-gold-500/30 text-[9px] tracking-[0.25em] uppercase">Tradition Woven with Elegance</p>
                </div>
              </Link>
              <p className="text-white/40 font-poppins text-sm leading-relaxed">
                Preserving the art of Kanchipuram silk weaving since 1985. Each saree tells a story of tradition, craftsmanship, and timeless elegance.
              </p>
              <div className="flex gap-3">
                {[FiInstagram, FiFacebook, FiTwitter, FiYoutube].map((Icon, i) => (
                  <motion.a key={i} href="#" whileHover={{ scale: 1.1, y: -2 }} className="w-10 h-10 bg-white/5 hover:bg-gold-500 rounded-xl flex items-center justify-center text-white/40 hover:text-maroon-900 transition-all border border-white/5 hover:border-gold-500/50">
                    <Icon size={16} />
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="font-playfair text-gold-500 text-lg mb-6">Quick Links</h4>
              <ul className="space-y-3">
                {['Kanchipuram Silk', 'Bridal Collection', 'Soft Silk', 'Temple Border', 'Party Wear', 'Festival Collection'].map((link) => (
                  <li key={link}>
                    <Link to="/products" className="text-white/40 hover:text-gold-500 font-poppins text-sm transition-colors hover:pl-2 inline-block duration-300">
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-playfair text-gold-500 text-lg mb-6">Customer Care</h4>
              <ul className="space-y-3">
                {['Track Order', 'Shipping Policy', 'Return Policy', 'Size Guide', 'FAQ', 'Privacy Policy'].map((link) => (
                  <li key={link}>
                    <a href="#" className="text-white/40 hover:text-gold-500 font-poppins text-sm transition-colors hover:pl-2 inline-block duration-300">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="font-playfair text-gold-500 text-lg mb-6">Contact Us</h4>
              <div className="space-y-4">
                {[
                  { icon: <FiMapPin size={16} />, text: '11/181 Conductor Raju Street, Rangapuram, Kondalampatti, Salem 636010' },
                  { icon: <FiPhone size={16} />, text: '+91 91508 12605' },
                  { icon: <FiMail size={16} />, text: 'dineshtextilesbv@gmail.com' },
                ].map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-gold-500/10 rounded-lg flex items-center justify-center text-gold-500/60 flex-shrink-0 mt-0.5">{item.icon}</div>
                    <p className="text-white/40 font-poppins text-sm">{item.text}</p>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <h5 className="text-gold-500/60 font-poppins text-xs uppercase tracking-wider mb-3">Newsletter</h5>
                <form className="flex">
                  <input type="email" placeholder="Your email" className="flex-1 px-4 py-2.5 bg-white/5 border border-white/10 rounded-l-xl text-sm font-poppins text-white placeholder-white/20 focus:outline-none focus:border-gold-500/50 transition-colors" />
                  <button className="bg-gold-500 hover:bg-gold-400 text-maroon-900 px-4 py-2.5 rounded-r-xl transition-colors flex-shrink-0"><FiArrowRight size={16} /></button>
                </form>
              </div>
            </div>
          </div>

          <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="font-poppins text-white/20 text-sm">&copy; 2024 Dinesh Tex. All rights reserved.</p>
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="font-poppins text-white/20 text-xs">Payments secured & verified</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
