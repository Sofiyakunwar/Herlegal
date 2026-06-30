export const API_BASE_URL = (
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'
)
  .replace(/\/$/, '') + '/api/v1'

export const AUTH_API_PREFIX = (import.meta.env.VITE_AUTH_API_PREFIX || '/auth')
  .replace(/^\/?/, '/')
  .replace(/\/$/, '')

export const AUTH_SESSION_STORAGE_KEY = 'her-legal-auth-session'

export const AUTH_ENDPOINTS = {
  register: '/register',
  verifyEmail: '/verifyEmail',
  login: '/login',
  forgotPassword: '/forgotPassword',
  resetPassword: '/resetPassword',
  refreshToken: '/refreshToken',
  changePassword: '/changePassword',
  logout: '/logout',
  validateToken: '/validateToken',
} as const

export const EMPTY_REGISTER_FORM = { username: '', email: '', phone: '', password: '', image: '' }
export const EMPTY_LOGIN_FORM = { email: '', password: '' }
export const EMPTY_VERIFY_FORM = { email: '', verificationCode: '' }
export const EMPTY_RESET_FORM = { email: '', resetCode: '', newPassword: '', confirmPassword: '' }
export const EMPTY_CHANGE_FORM = { currentPassword: '', newPassword: '', confirmPassword: '' }
