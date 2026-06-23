import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { GoogleLogin } from '@react-oauth/google'
import useAuthStore from '../store/authStore'

export default function Login() {
  const { googleLogin } = useAuthStore()
  const navigate = useNavigate()

  return (
    <>
      <Helmet><title>Login | Dinesh Tex</title></Helmet>
      <div className="min-h-[80vh] flex items-center justify-center bg-maroon-950 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-maroon-950/50 backdrop-blur-sm p-8 rounded-2xl border border-gold-500/10 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="font-playfair text-gold-500 text-3xl">Welcome Back</h1>
            <p className="font-poppins text-white/40 text-sm mt-2">Sign in to your Dinesh Tex account</p>
          </div>
          <div className="mb-6 flex justify-center">
            <GoogleLogin
              onSuccess={async (res) => { const ok = await googleLogin(res.credential); if (ok) navigate('/') }}
              onError={() => {}}
              theme="dark"
              size="large"
              width="100%"
              text="continue_with"
              shape="rectangular"
            />
          </div>
          <div className="mt-6 pt-6 border-t border-white/5 text-center">
            <Link to="/admin/login" className="font-poppins text-gold-500/50 text-xs hover:text-gold-500 transition-colors">
              Admin Login →
            </Link>
          </div>
        </motion.div>
      </div>
    </>
  )
}
