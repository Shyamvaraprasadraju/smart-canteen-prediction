import { createContext, useContext, useState } from 'react'
import { authService } from '../services/authService'
import toast from 'react-hot-toast'

const AuthContext = createContext()

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try { return JSON.parse(localStorage.getItem('sc-user')) } catch { return null }
  })
  const [token, setToken] = useState(() => localStorage.getItem('sc-token') || null)
  const [loading, setLoading] = useState(false)

  const login = async (email, password) => {
    setLoading(true)
    try {
      const res = await authService.login(email, password)
      setUser(res.user)
      setToken(res.token)
      localStorage.setItem('sc-user', JSON.stringify(res.user))
      localStorage.setItem('sc-token', res.token)
      toast.success(`Welcome back, ${res.user.name}!`)
      return true
    } catch (err) {
      toast.error(err.message || 'Login failed')
      return false
    } finally {
      setLoading(false)
    }
  }

  const register = async (name, email, password) => {
    setLoading(true)
    try {
      const res = await authService.register(name, email, password)
      setUser(res.user)
      setToken(res.token)
      localStorage.setItem('sc-user', JSON.stringify(res.user))
      localStorage.setItem('sc-token', res.token)
      toast.success('Account created successfully!')
      return true
    } catch (err) {
      toast.error(err.message || 'Registration failed')
      return false
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    setToken(null)
    localStorage.removeItem('sc-user')
    localStorage.removeItem('sc-token')
    toast.success('Logged out successfully')
  }

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
