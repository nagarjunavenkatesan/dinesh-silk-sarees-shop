import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { motion } from 'framer-motion'
import { FiPlus, FiEdit2, FiTrash2, FiEye, FiEyeOff } from 'react-icons/fi'
import api from '../../utils/api'
import useAuthStore from '../../store/authStore'
import toast from 'react-hot-toast'

export default function AdminProducts() {
  const { user } = useAuthStore()
  const navigate = useNavigate()
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [showModal, setShowModal] = useState(false)
  const [editProduct, setEditProduct] = useState(null)
  const [form, setForm] = useState({ name: '', description: '', price: '', original_price: '', category_id: '1', fabric: '', color: '', border_type: '', blouse_color: '', length: '', width: '', weight: '', stock: '0', is_featured: false, is_best_seller: false, is_new_arrival: false })
  const [images, setImages] = useState([])
  const [categories, setCategories] = useState([])

  useEffect(() => {
    if (user?.role !== 'admin') { navigate('/'); return }
    fetchProducts()
    api.get('/categories').then(({ data }) => setCategories(data)).catch(() => {})
  }, [user])

  const fetchProducts = () => {
    api.get('/products?limit=100').then(({ data }) => { setProducts(data.products); setLoading(false) }).catch(() => setLoading(false))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const formData = new FormData()
    Object.entries(form).forEach(([k, v]) => formData.append(k, v))
    images.forEach(img => formData.append('images', img))
    try {
      if (editProduct) { await api.put(`/admin/products/${editProduct.id}`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }); toast.success('Product updated') }
      else { await api.post('/admin/products', formData, { headers: { 'Content-Type': 'multipart/form-data' } }); toast.success('Product created') }
      setShowModal(false); setEditProduct(null); fetchProducts()
    } catch (err) { toast.error('Failed') }
  }

  const deleteProduct = async (id) => {
    if (!confirm('Delete this product?')) return
    await api.delete(`/admin/products/${id}`); toast.success('Deleted'); fetchProducts()
  }

  const openEdit = (p) => {
    setEditProduct(p)
    setForm({ name: p.name, description: p.description || '', price: p.price, original_price: p.original_price || '', category_id: p.category_id || '1', fabric: p.fabric || '', color: p.color || '', border_type: p.border_type || '', blouse_color: p.blouse_color || '', length: p.length || '', width: p.width || '', weight: p.weight || '', stock: p.stock || '0', is_featured: p.is_featured, is_best_seller: p.is_best_seller, is_new_arrival: p.is_new_arrival })
    setShowModal(true)
  }

  return (
    <>
      <Helmet><title>Manage Products | Admin</title></Helmet>
      <div className="bg-maroon-900 py-8"><div className="max-w-7xl mx-auto px-4 flex justify-between items-center"><h1 className="font-playfair text-gold-500 text-3xl">Products</h1><button onClick={() => { setEditProduct(null); setForm({ name: '', description: '', price: '', original_price: '', category_id: '1', fabric: '', color: '', border_type: '', blouse_color: '', length: '', width: '', weight: '', stock: '0', is_featured: false, is_best_seller: false, is_new_arrival: false }); setShowModal(true) }} className="btn-gold flex items-center gap-2 text-xs py-2"><FiPlus /> Add Product</button></div></div>
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-white rounded-sm shadow-md overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full font-poppins text-sm">
              <thead><tr className="bg-gray-50"><th className="text-left px-4 py-3 text-gray-400 font-normal">Product</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Price</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Stock</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Status</th><th className="text-left px-4 py-3 text-gray-400 font-normal">Actions</th></tr></thead>
              <tbody>
                {products.map((p) => (
                  <tr key={p.id} className="border-t border-gray-50 hover:bg-gray-50">
                    <td className="px-4 py-3"><div className="flex items-center gap-3"><div className="w-12 h-16 rounded-sm overflow-hidden bg-cream-50">{p.primary_image ? <img src={`${p.primary_image}`} alt="" className="w-full h-full object-cover" /> : <div className="w-full h-full bg-maroon-900 flex items-center justify-center"><span className="text-gold-500/30 text-xs font-playfair">DT</span></div>}</div><div><p className="font-medium text-maroon-900 line-clamp-1">{p.name}</p><p className="text-gray-400 text-xs">{p.category_name}</p></div></div></td>
                    <td className="px-4 py-3">₹{Number(p.price).toLocaleString('en-IN')}</td>
                    <td className="px-4 py-3"><span className={`font-semibold ${p.stock < 5 ? 'text-red-500' : 'text-green-600'}`}>{p.stock}</span></td>
                    <td className="px-4 py-3"><div className="flex gap-1">{p.is_featured && <span className="text-[10px] px-1.5 py-0.5 bg-gold-100 text-gold-700 rounded">Feat</span>}{p.is_best_seller && <span className="text-[10px] px-1.5 py-0.5 bg-blue-100 text-blue-700 rounded">Best</span>}{p.is_new_arrival && <span className="text-[10px] px-1.5 py-0.5 bg-green-100 text-green-700 rounded">New</span>}</div></td>
                    <td className="px-4 py-3"><div className="flex items-center gap-2"><button onClick={() => openEdit(p)} className="text-blue-500 hover:text-blue-700"><FiEdit2 size={14} /></button><button onClick={() => deleteProduct(p.id)} className="text-red-500 hover:text-red-700"><FiTrash2 size={14} /></button></div></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {showModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white rounded-sm shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-gray-100"><h2 className="font-playfair text-maroon-900 text-xl">{editProduct ? 'Edit Product' : 'Add Product'}</h2></div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <input placeholder="Product Name" required value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} className="input-field" />
              <textarea placeholder="Description" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className="input-field resize-none h-20" />
              <div className="grid grid-cols-2 gap-4">
                <input type="number" placeholder="Price" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} className="input-field" />
                <input type="number" placeholder="Original Price" value={form.original_price} onChange={(e) => setForm({ ...form, original_price: e.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <select value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })} className="input-field">
                  {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                </select>
                <input type="number" placeholder="Stock" value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <input placeholder="Fabric" value={form.fabric} onChange={(e) => setForm({ ...form, fabric: e.target.value })} className="input-field" />
                <input placeholder="Color" value={form.color} onChange={(e) => setForm({ ...form, color: e.target.value })} className="input-field" />
                <input placeholder="Border Type" value={form.border_type} onChange={(e) => setForm({ ...form, border_type: e.target.value })} className="input-field" />
              </div>
              <div className="grid grid-cols-3 gap-4">
                <input placeholder="Blouse Color" value={form.blouse_color} onChange={(e) => setForm({ ...form, blouse_color: e.target.value })} className="input-field" />
                <input placeholder="Length" value={form.length} onChange={(e) => setForm({ ...form, length: e.target.value })} className="input-field" />
                <input placeholder="Width" value={form.width} onChange={(e) => setForm({ ...form, width: e.target.value })} className="input-field" />
              </div>
              <div>
                <label className="font-poppins text-sm text-gray-500 block mb-1">Product Images</label>
                <input type="file" multiple accept="image/*" onChange={(e) => setImages(Array.from(e.target.files))} className="input-field file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:bg-maroon-50 file:text-maroon-900 file:font-poppins file:text-sm" />
              </div>
              <div className="flex gap-4">
                <label className="flex items-center gap-2 font-poppins text-sm"><input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="accent-maroon-900" /> Featured</label>
                <label className="flex items-center gap-2 font-poppins text-sm"><input type="checkbox" checked={form.is_best_seller} onChange={(e) => setForm({ ...form, is_best_seller: e.target.checked })} className="accent-maroon-900" /> Best Seller</label>
                <label className="flex items-center gap-2 font-poppins text-sm"><input type="checkbox" checked={form.is_new_arrival} onChange={(e) => setForm({ ...form, is_new_arrival: e.target.checked })} className="accent-maroon-900" /> New Arrival</label>
              </div>
              <div className="flex gap-3 pt-4">
                <button type="submit" className="btn-primary flex-1">{editProduct ? 'Update' : 'Create'} Product</button>
                <button type="button" onClick={() => setShowModal(false)} className="btn-outline flex-1">Cancel</button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </>
  )
}
