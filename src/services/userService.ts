import api from './api'
import {
  GetProfileResponse,
  UpdateProfileRequest,
  UpdateProfileResponse,
  UpdatePasswordRequest,
  UpdatePasswordResponse
} from '../types/auth'

export const userService = {
  // Get current user profile
  getProfile: async (): Promise<GetProfileResponse> => {
    const response = await api.get<GetProfileResponse>('/user')
    return response.data
  },

  // Update user profile (text fields only)
  updateProfile: async (profileData: UpdateProfileRequest): Promise<UpdateProfileResponse> => {
    const response = await api.patch<UpdateProfileResponse>('/user', profileData)
    return response.data
  },

  // Update user profile with avatar (using FormData)
  updateProfileWithAvatar: async (formData: FormData): Promise<UpdateProfileResponse> => {
    const response = await api.patch<UpdateProfileResponse>('/user', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    })
    return response.data
  },

  // Update user password
  updatePassword: async (passwordData: UpdatePasswordRequest): Promise<UpdatePasswordResponse> => {
    const response = await api.post<UpdatePasswordResponse>('/auth/password', passwordData)
    return response.data
  },
}
