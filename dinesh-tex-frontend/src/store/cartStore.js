import { create } from 'zustand'
import api from '../utils/api'
import toast from 'react-hot-toast'

const useCartStore = create((set, get) => ({
  items: [],
  saved: [],
  subtotal: 0,
  itemCount: 0,
  loading: false,
  fetchCart: async () => {
    try {
      const { data } = await api.get('/cart')
      set({ items: data.items, saved: data.saved, subtotal: data.subtotal, itemCount: data.itemCount })
    } catch (err) { console.error(err) }
  },
  addToCart: async (product_id, quantity = 1) => {
    try {
      const { data } = await api.post('/cart/add', { product_id, quantity })
      set({ items: data.items, subtotal: data.subtotal, itemCount: data.itemCount })
      toast.success('Added to cart')
    } catch (err) { toast.error('Failed to add') }
  },
  updateQuantity: async (itemId, quantity) => {
    try {
      await api.put(`/cart/update/${itemId}`, { quantity })
      get().fetchCart()
    } catch (err) { toast.error('Failed to update') }
  },
  removeFromCart: async (itemId) => {
    try {
      await api.delete(`/cart/remove/${itemId}`)
      get().fetchCart()
      toast.success('Removed from cart')
    } catch (err) { toast.error('Failed to remove') }
  },
  saveForLater: async (itemId) => {
    try {
      await api.put(`/cart/save-for-later/${itemId}`)
      get().fetchCart()
      toast.success('Saved for later')
    } catch (err) { toast.error('Failed') }
  },
  clearCart: async () => {
    try {
      await api.delete('/cart/clear')
      set({ items: [], saved: [], subtotal: 0, itemCount: 0 })
    } catch (err) { console.error(err) }
  }
}))

export default useCartStore
