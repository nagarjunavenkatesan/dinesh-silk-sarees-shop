import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import api from '../../utils/api'
import useAuthStore from '../../store/authStore'
import toast from 'react-hot-toast'

export default function AdminReviews() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [reviews, setReviews] = useState([])
  const [loading, setLoading] = useState(true)
  const [filter, setFilter] = useState('')

  useEffect(() => { if (user?.role !== 'admin') { navigate('/'); return } fetchReviews() }, [user, filter])

  const fetchReviews = () => {
    const params = filter ? `?approved=${filter}` : ''
    api.get(`/admin/reviews${params}`).then(({ data }) => { setReviews(data); setLoading(false) }).catch(() => setLoading(false))
  }

  const approveReview = async (id) => { await api.put(`/admin/reviews/${id}/approve`); toast.success('Approved'); fetchReviews() }
  const deleteReview = async (id) => { if (!confirm('Delete?')) return; await api.delete(`/admin/reviews/${id}`); toast.success('Deleted'); fetchReviews() }

  return (
    <>
      <Helmet><title>Review Moderation | Admin</title></Helmet>
      <div className="bg-maroon-900 py-8"><div className="max-w-7xl mx-auto px-4"><h1 className="font-playfair text-gold-500 text-3xl">Reviews</h1></div></div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex gap-2 mb-6">
          {[['', 'All'], ['false', 'Pending'], ['true', 'Approved']].map(([val, label]) => (
            <button key={val} onClick={() => setFilter(val)} className={`px-4 py-2 rounded-full font-poppins text-xs ${filter === val ? 'bg-maroon-900 text-white' : 'bg-gray-100 text-gray-600'}`}>{label}</button>
          ))}
        </div>
        <div className="space-y-4">
          {reviews.map(r => (
            <div key={r.id} className="bg-white p-6 rounded-sm shadow-md flex flex-col sm:flex-row gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex gap-0.5">{[1,2,3,4,5].map(s => <span key={s} className={`text-sm ${s <= r.rating ? 'text-gold-500' : 'text-gray-200'}`}>★</span>)}</div>
                  <span className="font-poppins text-xs text-gray-400">by {r.user_name}</span>
                  {r.is_approved ? <span className="text-[10px] px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Approved</span> : <span className="text-[10px] px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded-full">Pending</span>}
                </div>
                <p className="font-poppins text-gray-600 text-sm mb-1">Product: <span className="font-semibold text-maroon-900">{r.product_name}</span></p>
                <p className="font-poppins text-gray-500 text-sm">{r.comment}</p>
                {r.photo && <img src={`${r.photo}`} alt="" className="w-20 h-20 object-cover rounded-sm mt-2" />}
              </div>
              <div className="flex sm:flex-col gap-2 self-end">
                {!r.is_approved && <button onClick={() => approveReview(r.id)} className="bg-green-500 text-white text-xs px-4 py-2 rounded-sm hover:bg-green-600">Approve</button>}
                <button onClick={() => deleteReview(r.id)} className="bg-red-500 text-white text-xs px-4 py-2 rounded-sm hover:bg-red-600">Delete</button>
              </div>
            </div>
          ))}
          {reviews.length === 0 && <p className="font-poppins text-gray-400 text-center py-12">No reviews found</p>}
        </div>
      </div>
    </>
  )
}
