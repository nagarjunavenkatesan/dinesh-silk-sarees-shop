import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import api from '../../utils/api'
import useAuthStore from '../../store/authStore'
import toast from 'react-hot-toast'

export default function AdminUsers() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (user?.role !== 'admin') { navigate('/'); return }
    fetchUsers()
  }, [user])

  const fetchUsers = () => {
    api.get('/admin/users').then(({ data }) => { setUsers(data); setLoading(false) }).catch(() => setLoading(false))
  }

  const changeRole = async (id, role) => {
    await api.put(`/admin/users/${id}/role`, { role })
    toast.success('Role updated')
    fetchUsers()
  }

  const deleteUser = async (id) => {
    if (!confirm('Delete this user?')) return
    await api.delete(`/admin/users/${id}`)
    toast.success('User deleted')
    fetchUsers()
  }

  return (
    <>
      <Helmet><title>Manage Users | Admin</title></Helmet>
      <div className="bg-maroon-900 py-8"><div className="max-w-7xl mx-auto px-4"><h1 className="font-playfair text-gold-500 text-3xl">Customers</h1></div></div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-sm shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full font-poppins text-sm">
              <thead><tr className="bg-gray-50"><th className="text-left px-4 py-3 text-gray-400 font-normal">User</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Email</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Phone</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Role</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Joined</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Actions</th></tr></thead>
              <tbody>
                {users.map(u => (
                  <tr key={u.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-9 h-9 bg-maroon-900 rounded-full flex items-center justify-center">
                          {u.avatar ? <img src={u.avatar} alt="" className="w-full h-full rounded-full" /> : <span className="text-gold-500 text-xs font-bold">{u.name?.[0]}</span>}
                        </div>
                        <span className="font-medium text-maroon-900">{u.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-gray-500">{u.email}</td>
                    <td className="px-4 py-3 text-gray-500">{u.phone || '-'}</td>
                    <td className="px-4 py-3">
                      {u.id === user?.id ? (
                        <span className={`text-xs px-2 py-1 rounded-full capitalize ${u.role === 'admin' ? 'bg-gold-100 text-gold-700' : 'bg-gray-100 text-gray-600'}`}>{u.role}</span>
                      ) : (
                        <select value={u.role} onChange={(e) => changeRole(u.id, e.target.value)} className="input-field text-xs py-1 px-2 w-28">
                          <option value="customer">customer</option>
                          <option value="admin">admin</option>
                        </select>
                      )}
                    </td>
                    <td className="px-4 py-3 text-gray-400 text-xs">{new Date(u.created_at).toLocaleDateString('en-IN')}</td>
                    <td className="px-4 py-3">
                      {u.id !== user?.id && (
                        <button onClick={() => deleteUser(u.id)} className="bg-red-50 text-red-600 hover:bg-red-100 text-xs px-3 py-1 rounded-sm">Delete</button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </>
  )
}
