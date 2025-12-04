export interface User {
  id: string
  firstName: string
  lastName: string
  username: string
  email: string
  avatar?: string | null
  dateJoined: string
  lastProfileUpdate?: string
}

export interface LoginRequest {
  emailOrUsername: string
  password: string
}

export interface RegisterRequest {
  firstName: string
  lastName: string
  username: string
  email: string
  password: string
}

export interface LoginResponse {
  message: string
  token: string
  user: User
}

export interface RegisterResponse {
  message: string
  user: User
}

// Profile-related types
export interface GetProfileResponse {
  user: User
}

export interface UpdateProfileRequest {
  firstName?: string
  lastName?: string
  username?: string
  email?: string
}

export interface UpdateProfileResponse {
  message: string
  user: User
}

export interface UpdatePasswordRequest {
  currentPassword: string
  newPassword: string
}

export interface UpdatePasswordResponse {
  message: string
}

export interface AuthError {
  message: string
  field?: string
}
