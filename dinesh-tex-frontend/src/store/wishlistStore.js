import { create } from 'zustand'
import api from '../utils/api'
import toast from 'react-hot-toast'

const useWishlistStore = create((set, get) => ({
  items: [],
  loading: false,
  fetchWishlist: async () => {
    try {
      const { data } = await api.get('/wishlist')
      set({ items: data })
    } catch (err) { console.error(err) }
  },
  addToWishlist: async (product_id) => {
    try {
      await api.post('/wishlist/add', { product_id })
      get().fetchWishlist()
      toast.success('Added to wishlist')
    } catch (err) { toast.error('Failed') }
  },
  removeFromWishlist: async (productId) => {
    try {
      await api.delete(`/wishlist/remove/${productId}`)
      get().fetchWishlist()
      toast.success('Removed from wishlist')
    } catch (err) { toast.error('Failed') }
  },
  isWishlisted: (productId) => {
    return get().items.some(item => item.product_id === productId)
  }
}))

export default useWishlistStore
