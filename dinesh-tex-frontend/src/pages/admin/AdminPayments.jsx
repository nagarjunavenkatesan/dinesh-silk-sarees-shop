import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import api from '../../utils/api'
import useAuthStore from '../../store/authStore'
import toast from 'react-hot-toast'

export default function AdminPayments() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [payments, setPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')
  const [qrCodes, setQrCodes] = useState([])
  const [showQRModal, setShowQRModal] = useState(false)
  const [qrForm, setQrForm] = useState({ provider: 'Google Pay', upi_id: '' })
  const [qrImage, setQrImage] = useState(null)

  useEffect(() => { if (user?.role !== 'admin') { navigate('/'); return } fetchPayments(); api.get('/admin/qr-codes').then(({ data }) => setQrCodes(data)).catch(() => {}) }, [user, filter])

  const fetchPayments = () => {
    const params = filter ? `?status=${filter}` : ''
    api.get(`/admin/payments${params}`).then(({ data }) => { setPayments(data); setLoading(false) }).catch(() => setLoading(false))
  }

  const verifyPayment = async (id, status) => {
    await api.put(`/admin/payments/${id}/verify`, { status }); toast.success(`Payment ${status}`); fetchPayments()
  }

  const uploadQR = async (e) => {
    e.preventDefault()
    const fd = new FormData()
    fd.append('provider', qrForm.provider)
    fd.append('upi_id', qrForm.upi_id)
    if (qrImage) fd.append('qr_image', qrImage)
    await api.post('/admin/qr-codes', fd, { headers: { 'Content-Type': 'multipart/form-data' } })
    toast.success('QR code added'); setShowQRModal(false); api.get('/admin/qr-codes').then(({ data }) => setQrCodes(data))
  }

  const deleteQR = async (id) => {
    if (!confirm('Delete?')) return
    await api.delete(`/admin/qr-codes/${id}`); toast.success('Deleted'); api.get('/admin/qr-codes').then(({ data }) => setQrCodes(data))
  }

  const statusColors = { pending: 'bg-yellow-100 text-yellow-700', verified: 'bg-green-100 text-green-700', rejected: 'bg-red-100 text-red-700' }

  return (
    <>
      <Helmet><title>Payment Verification | Admin</title></Helmet>
      <div className="bg-maroon-900 py-8"><div className="max-w-7xl mx-auto px-4 flex justify-between items-center"><h1 className="font-playfair text-gold-500 text-3xl">Payments</h1><button onClick={() => setShowQRModal(true)} className="btn-gold text-xs py-2">Upload QR Code</button></div></div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6">
          {['', 'pending', 'verified', 'rejected'].map(s => <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full font-poppins text-xs capitalize ${filter === s ? 'bg-maroon-900 text-white' : 'bg-gray-100 text-gray-600'}`}>{s || 'All'}</button>)}
        </div>

        {qrCodes.length > 0 && (
          <div className="bg-white p-6 rounded-sm shadow-md mb-8">
            <h3 className="font-playfair text-maroon-900 text-lg mb-4">Active QR Codes</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {qrCodes.map(qr => (
                <div key={qr.id} className="text-center border border-gray-100 rounded-sm p-4 relative">
                  <button onClick={() => deleteQR(qr.id)} className="absolute top-2 right-2 text-red-400 hover:text-red-600 text-xs">✕</button>
                  {qr.qr_image && <img src={`${qr.qr_image}`} alt={qr.provider} className="w-32 h-32 object-contain mx-auto mb-2" />}
                  <p className="font-poppins font-semibold text-sm">{qr.provider}</p>
                  {qr.upi_id && <p className="font-poppins text-gray-400 text-xs">{qr.upi_id}</p>}
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="bg-white rounded-sm shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full font-poppins text-sm">
              <thead><tr className="bg-gray-50"><th className="text-left px-4 py-3 text-gray-400 font-normal">Order</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Customer</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Amount</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Screenshot</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Status</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Actions</th></tr></thead>
              <tbody>
                {payments.map(p => (
                  <tr key={p.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3 font-medium text-maroon-900">#{p.order_number}</td>
                    <td className="px-4 py-3">{p.customer_name}</td>
                    <td className="px-4 py-3 font-semibold">₹{Number(p.order_total).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3">{p.screenshot ? <a href={`${p.screenshot}`} target="_blank" rel="noreferrer" className="text-blue-500 hover:underline">View</a> : '-'}</td>
                    <td className="px-4 py-3"><span className={`text-xs px-2 py-1 rounded-full capitalize ${statusColors[p.status]}`}>{p.status}</span></td>
                    <td className="px-4 py-3">
                      {p.status === 'pending' && (
                        <div className="flex gap-2">
                          <button onClick={() => verifyPayment(p.id, 'verified')} className="bg-green-500 text-white text-xs px-3 py-1 rounded-sm hover:bg-green-600">Verify</button>
                          <button onClick={() => verifyPayment(p.id, 'rejected')} className="bg-red-500 text-white text-xs px-3 py-1 rounded-sm hover:bg-red-600">Reject</button>
                        </div>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showQRModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowQRModal(false)}>
          <div className="bg-white rounded-sm shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <h2 className="font-playfair text-maroon-900 text-xl mb-4">Upload QR Code</h2>
            <form onSubmit={uploadQR} className="space-y-4">
              <select value={qrForm.provider} onChange={e => setQrForm({ ...qrForm, provider: e.target.value })} className="input-field"><option>Google Pay</option><option>PhonePe</option><option>Paytm</option></select>
              <input placeholder="UPI ID" value={qrForm.upi_id} onChange={e => setQrForm({ ...qrForm, upi_id: e.target.value })} className="input-field" />
              <input type="file" accept="image/*" onChange={e => setQrImage(e.target.files[0])} className="input-field file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-maroon-50 file:text-maroon-900 file:text-sm" />
              <div className="flex gap-3"><button type="submit" className="btn-primary flex-1">Upload</button><button type="button" onClick={() => setShowQRModal(false)} className="btn-outline flex-1">Cancel</button></div>
            </form>
          </div>
        </div>
      )}
    </>
  )
}
