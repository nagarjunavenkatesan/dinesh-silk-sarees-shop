import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { GoogleLogin } from '@react-oauth/google'
import useAuthStore from '../store/authStore'

export default function Register() {
  const { googleLogin } = useAuthStore()
  const navigate = useNavigate()

  return (
    <>
      <Helmet><title>Register | Dinesh Tex</title></Helmet>
      <div className="min-h-[80vh] flex items-center justify-center bg-maroon-950 px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md bg-maroon-950/50 backdrop-blur-sm p-8 rounded-2xl border border-gold-500/10 shadow-2xl">
          <div className="text-center mb-8">
            <h1 className="font-playfair text-gold-500 text-3xl">Create Account</h1>
            <p className="font-poppins text-white/40 text-sm mt-2">Join Dinesh Tex for exclusive access</p>
          </div>
          <div className="mb-6 flex justify-center">
            <GoogleLogin
              onSuccess={async (res) => { const ok = await googleLogin(res.credential); if (ok) navigate('/') }}
              onError={() => {}}
              theme="dark"
              size="large"
              width="100%"
              text="signup_with"
              shape="rectangular"
            />
          </div>
          <p className="text-center mt-6 font-poppins text-sm text-white/40">
            Already have an account? <Link to="/login" className="text-gold-500 font-semibold hover:text-gold-400">Sign In</Link>
          </p>
        </motion.div>
      </div>
    </>
  )
}
