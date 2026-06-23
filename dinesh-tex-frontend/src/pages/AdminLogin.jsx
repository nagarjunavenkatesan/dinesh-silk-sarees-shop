import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiLock, FiUser, FiEye, FiEyeOff } from 'react-icons/fi'
import useAuthStore from '../store/authStore'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPass, setShowPass] = useState(false)
  const [error, setError] = useState('')
  const { login, loading } = useAuthStore()
  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    const ok = await login(email, password)
    if (ok) {
      const user = useAuthStore.getState().user
      if (user?.role === 'admin') {
        navigate('/admin')
      } else {
        setError('Access denied. Admin only.')
      }
    } else {
      setError('Invalid email or password')
    }
  }

  return (
    <>
      <Helmet><title>Admin Login | Dinesh Tex</title></Helmet>
      <div className="min-h-[80vh] flex items-center justify-center bg-maroon-950 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-maroon-950/50 backdrop-blur-sm p-8 rounded-2xl border border-gold-500/10 shadow-2xl">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gold-500/10 rounded-2xl flex items-center justify-center mx-auto mb-4 border border-gold-500/20">
              <FiLock className="text-gold-500" size={28} />
            </div>
            <h1 className="font-playfair text-gold-500 text-3xl">Admin Panel</h1>
            <p className="font-poppins text-white/40 text-sm mt-2">Sign in with admin credentials</p>
          </div>

          {error && (
            <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
              className="mb-4 p-3 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 font-poppins text-sm text-center">
              {error}
            </motion.div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <FiUser className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500/40" size={16} />
              <input
                type="email"
                placeholder="Admin Email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-poppins text-sm placeholder-white/30 focus:outline-none focus:border-gold-500/30 focus:ring-1 focus:ring-gold-500/20 transition-all"
              />
            </div>
            <div className="relative">
              <FiLock className="absolute left-4 top-1/2 -translate-y-1/2 text-gold-500/40" size={16} />
              <input
                type={showPass ? 'text' : 'password'}
                placeholder="Password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-11 pr-12 py-3 bg-white/5 border border-white/10 rounded-xl text-white font-poppins text-sm placeholder-white/30 focus:outline-none focus:border-gold-500/30 focus:ring-1 focus:ring-gold-500/20 transition-all"
              />
              <button type="button" onClick={() => setShowPass(!showPass)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gold-500/40 hover:text-gold-500 transition-colors">
                {showPass ? <FiEyeOff size={16} /> : <FiEye size={16} />}
              </button>
            </div>
            <button type="submit" disabled={loading}
              className="w-full py-3 rounded-xl font-poppins font-bold text-maroon-900 transition-all duration-300 shadow-xl hover:shadow-gold-400/20 hover:scale-[1.02] disabled:opacity-50"
              style={{ background: 'linear-gradient(135deg, #FFD700, #FFC107, #B8860B)' }}>
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <p className="text-center mt-6 font-poppins text-xs text-white/20">
            Forgot password? Contact superadmin.
          </p>
        </motion.div>
      </div>
    </>
  )
}
