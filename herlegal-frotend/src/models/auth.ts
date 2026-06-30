export type UserRole = 'user' | 'admin'

export type AuthMode = 'login' | 'register' | 'verify' | 'forgot' | 'reset' | 'change'

export interface AuthUser {
  _id: string
  username: string
  email: string
  phone: string
  role: UserRole
  image: string | null
  isVerified: boolean
  createdAt: string
  updatedAt: string
}

export interface AuthSession {
  user: AuthUser
  accessToken: string
  refreshToken: string
}

export interface ApiEnvelope<T> {
  success?: boolean
  message?: string
  data?: T
  user?: AuthUser
}

export interface RegisterPayload {
  username: string
  email: string
  phone: string
  password: string
  image?: string
}

export interface VerifyEmailPayload {
  email: string
  verificationCode: string
}

export interface LoginPayload {
  email: string
  password: string
}

export interface ResetPasswordPayload {
  email: string
  resetCode: string
  newPassword: string
  confirmPassword: string
}

export interface ChangePasswordPayload {
  currentPassword: string
  newPassword: string
  confirmPassword: string
}

export interface TokenPair {
  accessToken: string
  refreshToken: string
}
