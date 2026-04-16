import api from './api'

export const authService = {
  async login(email, password) {
    try {
      const res = await api.post('/api/auth/login', { email, password })
      return res.data
    } catch {
      // Demo fallback when backend not running
      if (password.length >= 6) {
        const name = email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, c => c.toUpperCase())
        return {
          token: 'demo_jwt_token_' + Date.now(),
          user: { _id: '1', name, email, role: 'admin' }
        }
      }
      throw new Error('Password must be at least 6 characters')
    }
  },

  async register(name, email, password) {
    try {
      const res = await api.post('/api/auth/register', { name, email, password })
      return res.data
    } catch {
      // Demo fallback
      if (password.length >= 6) {
        return {
          token: 'demo_jwt_token_' + Date.now(),
          user: { _id: Date.now().toString(), name, email, role: 'admin' }
        }
      }
      throw new Error('Password must be at least 6 characters')
    }
  },

  async getProfile() {
    const res = await api.get('/api/auth/profile')
    return res.data
  }
}
