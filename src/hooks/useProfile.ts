import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { userService } from '../services/userService'
import { useAuth } from '../contexts/AuthContext'
import { UpdateProfileRequest, UpdatePasswordRequest } from '../types/auth'

// Query keys for profile-related queries
export const profileKeys = {
  all: ['user'] as const,
  profile: () => [...profileKeys.all, 'profile'] as const,
}

// Hook to get user profile
export const useProfile = () => {
  return useQuery({
    queryKey: profileKeys.profile(),
    queryFn: () => userService.getProfile(),
    staleTime: 1000 * 60 * 5, // 5 minutes
    retry: 1,
  })
}

// Hook to update user profile (text fields only)
export const useUpdateProfile = () => {
  const queryClient = useQueryClient()
  const { updateUser } = useAuth()

  return useMutation({
    mutationFn: (profileData: UpdateProfileRequest) => 
      userService.updateProfile(profileData),
    onSuccess: (data) => {
      // Update the profile query cache
      queryClient.setQueryData(profileKeys.profile(), data)
      
      // Update the auth context with new user data
      updateUser(data.user)
      
      // Invalidate and refetch profile query
      queryClient.invalidateQueries({ queryKey: profileKeys.profile() })
    },
    onError: (error) => {
      console.error('Profile update failed:', error)
    },
  })
}

// Hook to update user profile with avatar
export const useUpdateProfileWithAvatar = () => {
  const queryClient = useQueryClient()
  const { updateUser } = useAuth()

  return useMutation({
    mutationFn: (formData: FormData) => 
      userService.updateProfileWithAvatar(formData),
    onSuccess: (data) => {
      // Update the profile query cache
      queryClient.setQueryData(profileKeys.profile(), data)
      
      // Update the auth context with new user data
      updateUser(data.user)
      
      // Invalidate and refetch profile query
      queryClient.invalidateQueries({ queryKey: profileKeys.profile() })
    },
    onError: (error) => {
      console.error('Profile with avatar update failed:', error)
    },
  })
}

// Hook to update user password
export const useUpdatePassword = () => {
  return useMutation({
    mutationFn: (passwordData: UpdatePasswordRequest) => 
      userService.updatePassword(passwordData),
    onSuccess: () => {
      // Password update successful - no need to update cache
      console.log('Password updated successfully')
    },
    onError: (error) => {
      console.error('Password update failed:', error)
    },
  })
}
