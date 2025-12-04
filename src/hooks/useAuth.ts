import { useMutation } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import { useClerk } from '@clerk/clerk-react'
import { authService } from '../services/authService'
import { useAuth } from '../contexts/AuthContext'
import { LoginRequest, RegisterRequest, AuthError } from '../types/auth'

export const useLogin = () => {
  const { login } = useAuth()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (credentials: LoginRequest) => authService.login(credentials),
    onSuccess: (data) => {
      login(data.token, data.user)
      navigate('/dashboard')
    },
    onError: (error: any) => {
      console.error('Login failed:', error)
      // Error will be handled by the component
    },
  })
}

export const useRegister = () => {
  const navigate = useNavigate()

  return useMutation({
    mutationFn: (userData: RegisterRequest) => authService.register(userData),
    onSuccess: () => {
      // After successful registration, redirect to login
      navigate('/login', { 
        state: { message: 'Registration successful! Please log in.' }
      })
    },
    onError: (error: any) => {
      console.error('Registration failed:', error)
      // Error will be handled by the component
    },
  })
}

export const useLogout = () => {
  const { logout } = useAuth()
  const { signOut } = useClerk()
  const navigate = useNavigate()

  return useMutation({
    mutationFn: async () => {
      // First call our backend logout
      await authService.logout()
      // Then sign out from Clerk if signed in
      await signOut()
    },
    onSuccess: () => {
      logout()
      navigate('/login')
    },
    onError: (error: any) => {
      console.error('Logout failed:', error)
      // Even if logout fails, clear local state and sign out from Clerk
      logout()
      signOut().catch(console.error)
      navigate('/login')
    },
  })
}

// Helper function to extract error message
export const getErrorMessage = (error: any): string => {
  if (error?.response?.data?.message) {
    return error.response.data.message
  }
  if (error?.message) {
    return error.message
  }
  return 'An unexpected error occurred'
}
