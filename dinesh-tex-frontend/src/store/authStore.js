import { create } from 'zustand'
import api from '../utils/api'
import toast from 'react-hot-toast'

const useAuthStore = create((set, get) => ({
  user: JSON.parse(localStorage.getItem('dt_user') || 'null'),
  token: localStorage.getItem('dt_token') || null,
  loading: false,
  login: async (email, password) => {
    set({ loading: true })
    try {
      const { data } = await api.post('/auth/login', { email, password })
      localStorage.setItem('dt_token', data.token)
      localStorage.setItem('dt_user', JSON.stringify(data.user))
      set({ user: data.user, token: data.token, loading: false })
      toast.success('Welcome back!')
      return true
    } catch (err) {
      set({ loading: false })
      toast.error(err.response?.data?.message || 'Login failed')
      return false
    }
  },
  register: async (name, email, password, phone) => {
    set({ loading: true })
    try {
      const { data } = await api.post('/auth/register', { name, email, password, phone })
      localStorage.setItem('dt_token', data.token)
      localStorage.setItem('dt_user', JSON.stringify(data.user))
      set({ user: data.user, token: data.token, loading: false })
      toast.success('Account created!')
      return true
    } catch (err) {
      set({ loading: false })
      toast.error(err.response?.data?.message || 'Registration failed')
      return false
    }
  },
  googleLogin: async (credential) => {
    set({ loading: true })
    try {
      const { data } = await api.post('/auth/google', { credential })
      localStorage.setItem('dt_token', data.token)
      localStorage.setItem('dt_user', JSON.stringify(data.user))
      set({ user: data.user, token: data.token, loading: false })
      toast.success('Welcome!')
      return true
    } catch (err) {
      set({ loading: false })
      toast.error(err.response?.data?.message || 'Google login failed')
      return false
    }
  },
  logout: () => {
    localStorage.removeItem('dt_token')
    localStorage.removeItem('dt_user')
    set({ user: null, token: null })
    toast.success('Logged out')
  },
  updateProfile: async (profile) => {
    try {
      const { data } = await api.put('/auth/profile', profile)
      localStorage.setItem('dt_user', JSON.stringify(data))
      set({ user: data })
      toast.success('Profile updated')
    } catch (err) {
      toast.error('Update failed')
    }
  }
}))

export default useAuthStore
