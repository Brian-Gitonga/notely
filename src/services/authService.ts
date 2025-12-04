import api from './api'
import type { LoginRequest, LoginResponse, RegisterRequest, RegisterResponse } from '../types/auth.js'

export const authService = {
  // Login user
  login: async (credentials: LoginRequest): Promise<LoginResponse> => {
    const response = await api.post<LoginResponse>('/auth/login', credentials)
    return response.data
  },

  // Register user
  register: async (userData: RegisterRequest): Promise<RegisterResponse> => {
    const response = await api.post<RegisterResponse>('/auth/register', userData)
    return response.data
  },

  // Logout user
  logout: async (): Promise<void> => {
    try {
      await api.post('/auth/logout')
    } catch (error) {
      // Even if the API call fails, we should clear local storage
      console.warn('Logout API call failed, but clearing local storage anyway')
    } finally {
      localStorage.removeItem('auth_token')
      localStorage.removeItem('user_data')
    }
  },

  // Get current user (if needed for profile updates)
  getCurrentUser: async () => {
    const response = await api.get('/user')
    return response.data
  },
}
