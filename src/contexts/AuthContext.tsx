import React, { createContext, useContext, useEffect, useState } from 'react'
import { useAuth as useClerkAuth } from '@clerk/clerk-react'
import { User } from '../types/auth'
import api from '../services/api'

interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  isLoading: boolean
  login: (token: string, user: User) => void
  logout: () => void
  updateUser: (user: User) => void
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null)
  const [token, setToken] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(true)
  const { isSignedIn, getToken: getClerkToken, isLoaded: isClerkLoaded } = useClerkAuth()

  // Sync Clerk user with backend and get JWT token
  const syncClerkUser = async () => {
    try {
      if (!isSignedIn) return null

      const clerkToken = await getClerkToken()
      if (!clerkToken) return null

      const response = await api.post('/auth/google', { clerkToken })
      return response.data
    } catch (error) {
      console.error('Failed to sync Clerk user:', error)
      return null
    }
  }

  // Initialize auth state from localStorage or Clerk
  useEffect(() => {
    const initializeAuth = async () => {
      try {
        // First check localStorage for existing JWT auth
        const storedToken = localStorage.getItem('auth_token')
        const storedUser = localStorage.getItem('user_data')

        if (storedToken && storedUser) {
          setToken(storedToken)
          setUser(JSON.parse(storedUser))
          return
        }

        // If no JWT auth but Clerk is signed in, sync with backend
        if (isClerkLoaded && isSignedIn && !storedToken) {
          const data = await syncClerkUser()
          if (data) {
            setToken(data.token)
            setUser(data.user)
            localStorage.setItem('auth_token', data.token)
            localStorage.setItem('user_data', JSON.stringify(data.user))
          }
        }
      } catch (error) {
        console.error('Error initializing auth state:', error)
        // Clear corrupted data
        localStorage.removeItem('auth_token')
        localStorage.removeItem('user_data')
      } finally {
        setIsLoading(false)
      }
    }

    if (isClerkLoaded) {
      initializeAuth()
    } else {
      // If Clerk is not available, just check localStorage and set loading to false
      const storedToken = localStorage.getItem('auth_token')
      const storedUser = localStorage.getItem('user_data')

      if (storedToken && storedUser) {
        try {
          setToken(storedToken)
          setUser(JSON.parse(storedUser))
        } catch (error) {
          console.error('Error parsing stored user data:', error)
          localStorage.removeItem('auth_token')
          localStorage.removeItem('user_data')
        }
      }
      setIsLoading(false)
    }
  }, [isClerkLoaded, isSignedIn, getClerkToken])

  const login = (newToken: string, newUser: User) => {
    setToken(newToken)
    setUser(newUser)
    localStorage.setItem('auth_token', newToken)
    localStorage.setItem('user_data', JSON.stringify(newUser))
  }

  const logout = () => {
    setToken(null)
    setUser(null)
    localStorage.removeItem('auth_token')
    localStorage.removeItem('user_data')
    // Note: Clerk logout should be handled separately by the component that calls this
  }

  const updateUser = (updatedUser: User) => {
    setUser(updatedUser)
    localStorage.setItem('user_data', JSON.stringify(updatedUser))
  }

  const value: AuthContextType = {
    user,
    token,
    isAuthenticated: !!token && !!user,
    isLoading,
    login,
    logout,
    updateUser,
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
