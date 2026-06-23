import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSearch, FiHeart, FiShoppingBag, FiUser, FiMenu, FiX, FiChevronDown, FiLogOut, FiPackage } from 'react-icons/fi'
import useAuthStore from '../store/authStore'
import useCartStore from '../store/cartStore'

const categories = [
  { name: 'Kanchipuram Silk', slug: 'kanchipuram-silk' },
  { name: 'Bridal Collection', slug: 'bridal' },
  { name: 'Soft Silk', slug: 'soft-silk' },
  { name: 'Temple Border', slug: 'temple-border' },
  { name: 'Party Wear', slug: 'party-wear' },
  { name: 'Festival Collection', slug: 'festival' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [catOpen, setCatOpen] = useState(false)
  const [userOpen, setUserOpen] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const { user, logout } = useAuthStore()
  const { itemCount, fetchCart } = useCartStore()
  const navigate = useNavigate()

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', handleScroll)
    if (user) fetchCart()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [user])

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) { navigate(`/products?search=${searchQuery}`); setSearchQuery(''); setSearchOpen(false) }
  }

  return (
    <>
      <motion.header initial={{ y: -100 }} animate={{ y: 0 }} className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${scrolled ? 'bg-maroon-950 backdrop-blur-md shadow-lg shadow-black/30 border-b border-gold-500/10' : 'bg-maroon-950/90 backdrop-blur-sm border-b border-gold-500/5'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between h-20">
            <button onClick={() => setMobileOpen(true)} className="lg:hidden text-gold-400 p-2 hover:bg-gold-500/5 rounded-xl transition-colors">
              <FiMenu size={22} />
            </button>

            <Link to="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center shadow-lg shadow-gold-500/20 group-hover:shadow-gold-500/40 transition-shadow group-hover:scale-105 transition-transform">
                <span className="font-playfair text-maroon-900 font-bold text-lg">D</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="font-playfair text-gold-500 text-xl font-bold leading-none">Dinesh Tex</h1>
                <p className="font-poppins text-gold-500/40 text-[9px] tracking-[0.3em] uppercase">Tradition Woven with Elegance</p>
              </div>
            </Link>

            <nav className="hidden lg:flex items-center gap-1">
              <Link to="/" className="text-gold-300/80 hover:text-gold-500 font-poppins text-sm tracking-wide transition-colors px-4 py-2 rounded-xl hover:bg-gold-500/5">Home</Link>
              <div className="relative" onMouseEnter={() => setCatOpen(true)} onMouseLeave={() => setCatOpen(false)}>
                <button className="text-gold-300/80 hover:text-gold-500 font-poppins text-sm tracking-wide transition-colors px-4 py-2 rounded-xl hover:bg-gold-500/5 flex items-center gap-1">
                  Collections <FiChevronDown size={14} className={`transition-transform ${catOpen ? 'rotate-180' : ''}`} />
                </button>
                <AnimatePresence>
                  {catOpen && (
                    <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }} transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-64 bg-maroon-950/95 backdrop-blur-xl shadow-2xl shadow-black/30 rounded-2xl border border-white/10 overflow-hidden">
                      <div className="p-2">
                        {categories.map((cat) => (
                          <Link key={cat.slug} to={`/products?category=${cat.slug}`}
                            className="flex items-center gap-3 px-4 py-3 text-sm font-poppins text-white/60 hover:text-gold-500 hover:bg-white/5 rounded-xl transition-all">
                            <span className="w-1.5 h-1.5 bg-gold-500/30 rounded-full" />
                            {cat.name}
                          </Link>
                        ))}
                        <div className="border-t border-white/10 mt-1 pt-1">
                          <Link to="/products" className="flex items-center justify-center px-4 py-3 text-sm font-poppins font-semibold text-gold-500 hover:bg-gold-500/10 rounded-xl transition-all">
                            View All Collections
                          </Link>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
              <Link to="/instasarees" className="text-gold-300/80 hover:text-gold-500 font-poppins text-sm tracking-wide transition-colors px-4 py-2 rounded-xl hover:bg-gold-500/5">InstaSarees</Link>
              <Link to="/3d-experience" className="text-gold-300/80 hover:text-gold-500 font-poppins text-sm tracking-wide transition-colors px-4 py-2 rounded-xl hover:bg-gold-500/5">3D Experience</Link>
              <Link to="/products" className="text-gold-300/80 hover:text-gold-500 font-poppins text-sm tracking-wide transition-colors px-4 py-2 rounded-xl hover:bg-gold-500/5">Shop</Link>
            </nav>

            <div className="flex items-center gap-1">
              <button onClick={() => setSearchOpen(!searchOpen)} className="text-gold-300/70 hover:text-gold-500 p-2.5 rounded-xl hover:bg-gold-500/5 transition-all">
                <FiSearch size={19} />
              </button>
              <Link to="/wishlist" className="text-gold-300/70 hover:text-gold-500 p-2.5 rounded-xl hover:bg-gold-500/5 transition-all relative">
                <FiHeart size={19} />
              </Link>
              <Link to="/cart" className="text-gold-300/70 hover:text-gold-500 p-2.5 rounded-xl hover:bg-gold-500/5 transition-all relative">
                <FiShoppingBag size={19} />
                {itemCount > 0 && (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }} className="absolute -top-0.5 -right-0.5 w-5 h-5 bg-gold-500 text-maroon-900 rounded-full text-[10px] font-bold flex items-center justify-center shadow-lg">
                    {itemCount}
                  </motion.span>
                )}
              </Link>
              <div className="relative">
                {user ? (
                  <button onClick={() => setUserOpen(!userOpen)} className="text-gold-300/70 hover:text-gold-500 p-2.5 rounded-xl hover:bg-gold-500/5 transition-all">
                    {user.avatar ? <img src={user.avatar} alt="" className="w-6 h-6 rounded-lg" /> : <FiUser size={19} />}
                  </button>
                ) : (
                  <Link to="/login" className="text-gold-300/70 hover:text-gold-500 p-2.5 rounded-xl hover:bg-gold-500/5 transition-all">
                    <FiUser size={19} />
                  </Link>
                )}
                <AnimatePresence>
                  {userOpen && user && (
                    <motion.div initial={{ opacity: 0, y: 10, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      className="absolute top-full right-0 mt-2 w-60 bg-maroon-950/95 backdrop-blur-xl shadow-2xl shadow-black/30 rounded-2xl border border-white/10 overflow-hidden">
                      <div className="px-4 py-3 border-b border-white/10">
                        <p className="font-poppins font-semibold text-sm text-white">{user.name}</p>
                        <p className="font-poppins text-white/40 text-xs">{user.email}</p>
                      </div>
                      <div className="p-2">
                        <Link to="/profile" onClick={() => setUserOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm font-poppins text-white/60 hover:text-gold-500 hover:bg-white/5 rounded-xl transition-all"><FiUser size={14} /> My Profile</Link>
                        <Link to="/orders" onClick={() => setUserOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm font-poppins text-white/60 hover:text-gold-500 hover:bg-white/5 rounded-xl transition-all"><FiPackage size={14} /> My Orders</Link>
                        {user.role === 'admin' && <Link to="/admin" onClick={() => setUserOpen(false)} className="flex items-center gap-3 px-4 py-2.5 text-sm font-poppins text-gold-500 font-semibold hover:bg-gold-500/10 rounded-xl transition-all">Admin Dashboard</Link>}
                        <button onClick={() => { logout(); setUserOpen(false) }} className="flex items-center gap-3 px-4 py-2.5 text-sm font-poppins text-red-400 hover:bg-red-500/10 rounded-xl transition-all w-full"><FiLogOut size={14} /> Logout</button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>

        <AnimatePresence>
          {searchOpen && (
            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="bg-maroon-950/95 backdrop-blur-xl border-t border-white/5 overflow-hidden">
              <form onSubmit={handleSearch} className="max-w-3xl mx-auto px-6 py-5">
                <div className="flex items-center gap-4">
                  <FiSearch className="text-gold-500/50" size={20} />
                  <input type="text" value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} placeholder="Search Kanchipuram Silk, Bridal Sarees..." className="flex-1 bg-transparent text-white placeholder-white/30 font-poppins text-sm focus:outline-none" autoFocus />
                  <button type="button" onClick={() => setSearchOpen(false)} className="text-white/40 hover:text-white"><FiX size={20} /></button>
                </div>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.header>

      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50" onClick={() => setMobileOpen(false)} />
            <motion.div initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', damping: 25, stiffness: 200 }} className="fixed top-0 left-0 bottom-0 w-80 bg-maroon-950 z-50 overflow-y-auto border-r border-white/10">
              <div className="flex items-center justify-between p-5 border-b border-white/10">
                <h2 className="font-playfair text-gold-500 text-xl">Dinesh Tex</h2>
                <button onClick={() => setMobileOpen(false)} className="text-white/60 hover:text-white p-1"><FiX size={24} /></button>
              </div>
              <div className="p-5 space-y-1">
                <Link to="/" onClick={() => setMobileOpen(false)} className="block py-3 px-4 text-white/80 font-poppins rounded-xl hover:bg-white/5 transition-colors">Home</Link>
                <Link to="/products" onClick={() => setMobileOpen(false)} className="block py-3 px-4 text-white/80 font-poppins rounded-xl hover:bg-white/5 transition-colors">All Collections</Link>
                {categories.map((cat) => (
                  <Link key={cat.slug} to={`/products?category=${cat.slug}`} onClick={() => setMobileOpen(false)} className="block py-2.5 pl-8 pr-4 text-white/50 font-poppins text-sm rounded-xl hover:bg-white/5 transition-colors">{cat.name}</Link>
                ))}
                <Link to="/instasarees" onClick={() => setMobileOpen(false)} className="block py-3 px-4 text-white/80 font-poppins rounded-xl hover:bg-white/5 transition-colors">InstaSarees</Link>
                <Link to="/3d-experience" onClick={() => setMobileOpen(false)} className="block py-3 px-4 text-white/80 font-poppins rounded-xl hover:bg-white/5 transition-colors">3D Experience</Link>
                <div className="border-t border-white/10 pt-4 mt-4">
                  {user ? (
                    <>
                      <div className="px-4 mb-4"><p className="font-poppins font-semibold text-white">{user.name}</p><p className="text-white/40 text-xs">{user.email}</p></div>
                      <Link to="/profile" onClick={() => setMobileOpen(false)} className="block py-3 px-4 text-white/80 font-poppins rounded-xl hover:bg-white/5">My Profile</Link>
                      <Link to="/orders" onClick={() => setMobileOpen(false)} className="block py-3 px-4 text-white/80 font-poppins rounded-xl hover:bg-white/5">My Orders</Link>
                      <button onClick={() => { logout(); setMobileOpen(false) }} className="block py-3 px-4 text-gold-500 font-poppins font-semibold w-full text-left rounded-xl hover:bg-gold-500/10">Logout</button>
                    </>
                  ) : (
                    <Link to="/login" onClick={() => setMobileOpen(false)} className="block py-3 px-4 text-gold-500 font-poppins font-semibold rounded-xl hover:bg-gold-500/10">Login / Register</Link>
                  )}
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
      <div className="h-20"></div>
    </>
  )
}
