import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiUser, FiPackage, FiHeart, FiMapPin, FiEdit2 } from 'react-icons/fi'
import useAuthStore from '../store/authStore'
import { Link } from 'react-router-dom'

export default function Profile() {
  const { user, updateProfile } = useAuthStore()
  const [form, setForm] = useState({ name: user?.name || '', phone: user?.phone || '' })
  const [activeTab, setActiveTab] = useState('profile')

  return (
    <>
      <Helmet><title>My Profile | Dinesh Tex</title></Helmet>
      <div className="bg-maroon-900 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><h1 className="font-playfair text-gold-500 text-4xl">My Account</h1></div></div>
      <div className="max-w-5xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="bg-white p-6 rounded-sm shadow-sm h-fit">
            <div className="text-center mb-6">
              <div className="w-20 h-20 bg-maroon-900 rounded-full flex items-center justify-center mx-auto mb-3">
                {user?.avatar ? <img src={user.avatar} alt="" className="w-full h-full rounded-full" /> : <span className="font-playfair text-gold-500 text-2xl">{user?.name?.[0]}</span>}
              </div>
              <p className="font-playfair text-maroon-900 font-semibold">{user?.name}</p>
              <p className="font-poppins text-gray-400 text-sm">{user?.email}</p>
            </div>
            <nav className="space-y-1">
              {[
                { icon: <FiUser size={16} />, label: 'Profile', tab: 'profile' },
                { icon: <FiPackage size={16} />, label: 'Orders', tab: 'orders' },
                { icon: <FiHeart size={16} />, label: 'Wishlist', tab: 'wishlist' },
                { icon: <FiMapPin size={16} />, label: 'Addresses', tab: 'addresses' },
              ].map((item) => (
                <button key={item.tab} onClick={() => setActiveTab(item.tab)} className={`w-full flex items-center gap-3 px-4 py-3 rounded-sm font-poppins text-sm transition-colors ${activeTab === item.tab ? 'bg-maroon-900 text-gold-500' : 'text-gray-600 hover:bg-cream-50'}`}>
                  {item.icon} {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="md:col-span-3">
            {activeTab === 'profile' && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white p-8 rounded-sm shadow-md">
                <h2 className="font-playfair text-maroon-900 text-2xl mb-6">Profile Details</h2>
                <div className="space-y-4">
                  <div><label className="font-poppins text-sm text-gray-500 block mb-1">Name</label><input value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" /></div>
                  <div><label className="font-poppins text-sm text-gray-500 block mb-1">Email</label><input value={user?.email} disabled className="input-field bg-gray-50" /></div>
                  <div><label className="font-poppins text-sm text-gray-500 block mb-1">Phone</label><input value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} className="input-field" /></div>
                  <button onClick={() => updateProfile(form)} className="btn-primary">Save Changes</button>
                </div>
              </motion.div>
            )}
            {activeTab === 'orders' && <div className="bg-white p-8 rounded-sm shadow-md text-center"><FiPackage className="mx-auto text-gray-200 mb-4" size={48} /><p className="font-playfair text-gray-300 text-xl mb-4">Your orders</p><Link to="/orders" className="text-maroon-900 font-poppins text-sm hover:text-gold-600">View All Orders →</Link></div>}
            {activeTab === 'wishlist' && <div className="bg-white p-8 rounded-sm shadow-md text-center"><FiHeart className="mx-auto text-gray-200 mb-4" size={48} /><p className="font-playfair text-gray-300 text-xl mb-4">Your wishlist</p><Link to="/wishlist" className="text-maroon-900 font-poppins text-sm hover:text-gold-600">View Wishlist →</Link></div>}
            {activeTab === 'addresses' && <div className="bg-white p-8 rounded-sm shadow-md text-center"><FiMapPin className="mx-auto text-gray-200 mb-4" size={48} /><p className="font-playfair text-gray-300 text-xl mb-4">Manage addresses</p><p className="font-poppins text-gray-400 text-sm">Add addresses during checkout</p></div>}
          </div>
        </div>
      </div>
    </>
  )
}
