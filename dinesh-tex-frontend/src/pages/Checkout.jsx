import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiMapPin, FiCreditCard, FiCheck, FiUpload } from 'react-icons/fi'
import toast from 'react-hot-toast'
import useCartStore from '../store/cartStore'
import api from '../utils/api'

export default function Checkout() {
  const navigate = useNavigate()
  const { items, subtotal, fetchCart } = useCartStore()
  const [step, setStep] = useState(1)
  const [addresses, setAddresses] = useState([])
  const [selectedAddress, setSelectedAddress] = useState(null)
  const [qrCodes, setQrCodes] = useState([])
  const [selectedQR, setSelectedQR] = useState(null)
  const [screenshot, setScreenshot] = useState(null)
  const [orderId, setOrderId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [newAddress, setNewAddress] = useState({ full_name: '', phone: '', street: '', city: '', state: '', pincode: '' })
  const [showNewAddress, setShowNewAddress] = useState(false)

  const shipping = subtotal > 5000 ? 0 : 150
  const tax = Math.round(subtotal * 0.03)
  const total = subtotal + shipping + tax

  useEffect(() => {
    fetchCart()
    api.get('/addresses').then(({ data }) => setAddresses(data)).catch(() => {})
    api.get('/payments/qr-codes').then(({ data }) => setQrCodes(data)).catch(() => {})
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(async (pos) => {
        try {
          const { latitude, longitude } = pos.coords
          const { data } = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`).then(r => r.json())
          if (data) setNewAddress(prev => ({ ...prev, street: data.address?.road || '', city: data.address?.city || data.address?.town || '', state: data.address?.state || '', pincode: data.address?.postcode || '' }))
        } catch (e) {}
      }, () => {})
    }
  }, [])

  const saveAddress = async () => {
    const { data } = await api.post('/addresses', newAddress)
    setAddresses([...addresses, { ...newAddress, id: data.id }])
    setSelectedAddress(data.id)
    setShowNewAddress(false)
    toast.success('Address saved')
  }

  const placeOrder = async () => {
    if (!selectedAddress && !showNewAddress) { toast.error('Please select or add an address'); return }
    setLoading(true)
    try {
      if (showNewAddress) await saveAddress()
      const { data } = await api.post('/orders/create', { address_id: selectedAddress, shipping_address: showNewAddress ? newAddress : null })
      setOrderId(data.order_id)
      setStep(2)
      toast.success('Order placed! Now upload payment screenshot.')
    } catch (err) { toast.error(err.response?.data?.message || 'Failed') }
    setLoading(false)
  }

  const submitPayment = async () => {
    if (!screenshot) { toast.error('Please upload payment screenshot'); return }
    setLoading(true)
    try {
      const formData = new FormData()
      formData.append('order_id', orderId)
      formData.append('qr_used', selectedQR)
      formData.append('screenshot', screenshot)
      await api.post('/payments/submit', formData, { headers: { 'Content-Type': 'multipart/form-data' } })
      setStep(3)
      toast.success('Payment submitted! Awaiting verification.')
    } catch (err) { toast.error('Payment submission failed') }
    setLoading(false)
  }

  return (
    <>
      <Helmet><title>Checkout | Dinesh Tex</title></Helmet>
      <div className="bg-maroon-900 py-12"><div className="max-w-7xl mx-auto px-4 text-center"><h1 className="font-playfair text-gold-500 text-4xl">Checkout</h1></div></div>

      <div className="max-w-4xl mx-auto px-4 py-12">
        <div className="flex items-center justify-center gap-4 mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-poppins text-sm font-bold ${step >= s ? 'bg-gold-500 text-maroon-900' : 'bg-gray-200 text-gray-400'}`}>{s}</div>
              <span className={`font-poppins text-sm hidden sm:block ${step >= s ? 'text-maroon-900 font-semibold' : 'text-gray-400'}`}>{s === 1 ? 'Address' : s === 2 ? 'Payment' : 'Confirm'}</span>
              {s < 3 && <div className={`w-12 h-0.5 ${step > s ? 'bg-gold-500' : 'bg-gray-200'}`}></div>}
            </div>
          ))}
        </div>

        {step === 1 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-playfair text-maroon-900 text-2xl mb-6 flex items-center gap-2"><FiMapPin /> Delivery Address</h2>
            <div className="space-y-3 mb-6">
              {addresses.map((addr) => (
                <label key={addr.id} className={`block p-4 border-2 rounded-sm cursor-pointer transition-colors ${selectedAddress === addr.id ? 'border-gold-500 bg-gold-50' : 'border-gray-200 hover:border-gray-300'}`}>
                  <input type="radio" name="address" value={addr.id} checked={selectedAddress === addr.id} onChange={() => setSelectedAddress(addr.id)} className="mr-3 accent-maroon-900" />
                  <span className="font-poppins text-sm"><strong>{addr.full_name}</strong> - {addr.street}, {addr.city}, {addr.state} - {addr.pincode} | {addr.phone}</span>
                </label>
              ))}
            </div>
            <button onClick={() => setShowNewAddress(!showNewAddress)} className="font-poppins text-maroon-900 text-sm font-semibold mb-4 hover:text-gold-600">+ Add New Address</button>
            {showNewAddress && (
              <div className="bg-white p-6 rounded-sm shadow-sm border border-gray-100 space-y-4 mb-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input placeholder="Full Name" value={newAddress.full_name} onChange={(e) => setNewAddress({ ...newAddress, full_name: e.target.value })} className="input-field" />
                  <input placeholder="Phone" value={newAddress.phone} onChange={(e) => setNewAddress({ ...newAddress, phone: e.target.value })} className="input-field" />
                </div>
                <input placeholder="Street Address" value={newAddress.street} onChange={(e) => setNewAddress({ ...newAddress, street: e.target.value })} className="input-field" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <input placeholder="City" value={newAddress.city} onChange={(e) => setNewAddress({ ...newAddress, city: e.target.value })} className="input-field" />
                  <input placeholder="State" value={newAddress.state} onChange={(e) => setNewAddress({ ...newAddress, state: e.target.value })} className="input-field" />
                  <input placeholder="Pincode" value={newAddress.pincode} onChange={(e) => setNewAddress({ ...newAddress, pincode: e.target.value })} className="input-field" />
                </div>
              </div>
            )}
            <div className="bg-white p-6 rounded-sm shadow-md mb-6">
              <h3 className="font-playfair text-maroon-900 text-lg mb-4">Order Summary</h3>
              {items.map((item) => <div key={item.id} className="flex justify-between py-2 border-b border-gray-50 font-poppins text-sm"><span className="text-gray-600">{item.name} x {item.quantity}</span><span>₹{(item.price * item.quantity).toLocaleString('en-IN')}</span></div>)}
              <div className="flex justify-between py-2 font-poppins text-sm"><span className="text-gray-500">Shipping</span><span>{shipping === 0 ? 'Free' : `₹${shipping}`}</span></div>
              <div className="flex justify-between py-2 font-poppins text-sm"><span className="text-gray-500">Tax</span><span>₹{tax.toLocaleString('en-IN')}</span></div>
              <div className="flex justify-between py-3 font-poppins font-bold text-lg border-t border-gray-200 mt-2"><span>Total</span><span className="text-maroon-900">₹{total.toLocaleString('en-IN')}</span></div>
            </div>
            <button onClick={placeOrder} disabled={loading || (!selectedAddress && !showNewAddress)} className="btn-gold w-full py-4">{loading ? 'Placing Order...' : 'Place Order & Proceed to Payment'}</button>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <h2 className="font-playfair text-maroon-900 text-2xl mb-6 flex items-center gap-2"><FiCreditCard /> QR Payment</h2>
            <p className="font-poppins text-gray-500 text-sm mb-6">Scan any QR code below to pay ₹{total.toLocaleString('en-IN')}, then upload the screenshot.</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
              {qrCodes.length > 0 ? qrCodes.map((qr) => (
                <label key={qr.id} className={`block p-4 border-2 rounded-sm cursor-pointer text-center ${selectedQR === qr.id ? 'border-gold-500 bg-gold-50' : 'border-gray-200'}`}>
                  <input type="radio" name="qr" value={qr.id} checked={selectedQR === qr.id} onChange={() => setSelectedQR(String(qr.id))} className="sr-only" />
                  <img src={`${qr.qr_image}`} alt={qr.provider} className="w-full h-48 object-contain mb-2" />
                  <p className="font-poppins font-semibold text-sm">{qr.provider}</p>
                  {qr.upi_id && <p className="font-poppins text-gray-400 text-xs">{qr.upi_id}</p>}
                </label>
              )) : (
                <>
                  <div className="p-4 border-2 border-gray-200 rounded-sm text-center cursor-pointer hover:border-gold-500" onClick={() => setSelectedQR('gpay')}><div className="w-full h-48 bg-gray-100 flex items-center justify-center mb-2"><span className="text-gray-400 font-poppins">Google Pay</span></div><p className="font-poppins font-semibold text-sm">Google Pay</p></div>
                  <div className="p-4 border-2 border-gray-200 rounded-sm text-center cursor-pointer hover:border-gold-500" onClick={() => setSelectedQR('phonepe')}><div className="w-full h-48 bg-gray-100 flex items-center justify-center mb-2"><span className="text-gray-400 font-poppins">PhonePe</span></div><p className="font-poppins font-semibold text-sm">PhonePe</p></div>
                  <div className="p-4 border-2 border-gray-200 rounded-sm text-center cursor-pointer hover:border-gold-500" onClick={() => setSelectedQR('paytm')}><div className="w-full h-48 bg-gray-100 flex items-center justify-center mb-2"><span className="text-gray-400 font-poppins">Paytm</span></div><p className="font-poppins font-semibold text-sm">Paytm</p></div>
                </>
              )}
            </div>
            <div className="bg-white p-6 rounded-sm shadow-md mb-6">
              <p className="font-poppins font-semibold text-sm text-maroon-900 mb-4 flex items-center gap-2"><FiUpload /> Upload Payment Screenshot</p>
              <input type="file" accept="image/*" onChange={(e) => setScreenshot(e.target.files[0])} className="input-field file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-maroon-50 file:text-maroon-900 file:font-poppins file:text-sm" />
              {screenshot && <p className="font-poppins text-green-600 text-sm mt-2">✓ {screenshot.name}</p>}
            </div>
            <button onClick={submitPayment} disabled={loading || !screenshot} className="btn-gold w-full py-4">{loading ? 'Submitting...' : 'Submit Payment'}</button>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-16">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6"><FiCheck className="text-green-600" size={40} /></div>
            <h2 className="font-playfair text-maroon-900 text-3xl mb-4">Order Placed Successfully!</h2>
            <p className="font-poppins text-gray-500 mb-2">Your payment screenshot has been submitted.</p>
            <p className="font-poppins text-gray-500 mb-8">Our team will verify your payment shortly.</p>
            <div className="flex justify-center gap-4">
              <button onClick={() => navigate('/orders')} className="btn-primary">View Orders</button>
              <button onClick={() => navigate('/products')} className="btn-outline">Continue Shopping</button>
            </div>
          </motion.div>
        )}
      </div>
    </>
  )
}
