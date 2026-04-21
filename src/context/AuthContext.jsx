import { createContext, useContext, useState } from 'react'
import api from '../services/api'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) throw new Error('useAuth must be used within AuthProvider')
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const token = localStorage.getItem('token')
    const name = localStorage.getItem('userName')
    const email = localStorage.getItem('userEmail')
    return token ? { name, email } : null
  })

  const login = async (email, password) => {
    const data = await api.post('/auth/login', { email, password })
    if (data.error) return false
    localStorage.setItem('token', data.token)
    localStorage.setItem('userName', data.name)
    localStorage.setItem('userEmail', data.email)
    setUser({ name: data.name, email: data.email })
    return true
  }

  const register = async (email, password, name) => {
    const data = await api.post('/auth/register', { email, password, name })
    if (data.error) return { success: false, error: data.error }
    localStorage.setItem('token', data.token)
    localStorage.setItem('userName', data.name)
    localStorage.setItem('userEmail', data.email)
    setUser({ name: data.name, email: data.email })
    return { success: true }
  }

  const logout = () => {
    localStorage.removeItem('token')
    localStorage.removeItem('userName')
    localStorage.removeItem('userEmail')
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
