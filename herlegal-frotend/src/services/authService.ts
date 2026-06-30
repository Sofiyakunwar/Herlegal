import { AUTH_ENDPOINTS } from '../constants/auth'
import {
  AuthSession,
  AuthUser,
  ChangePasswordPayload,
  LoginPayload,
  RegisterPayload,
  ResetPasswordPayload,
  TokenPair,
  VerifyEmailPayload,
} from '../models/auth'
import { ApiError, apiRequest } from './httpService'

export const authService = {
  async register(payload: RegisterPayload) {
    const response = await apiRequest<{ user: AuthUser }>(AUTH_ENDPOINTS.register, {
      method: 'POST',
      body: JSON.stringify(payload),
    })

    return response.data?.user
  },

  async verifyEmail(payload: VerifyEmailPayload) {
    const response = await apiRequest<AuthUser>(AUTH_ENDPOINTS.verifyEmail, {
      method: 'POST',
      body: JSON.stringify(payload),
    })

    return response.data
  },

  async login(payload: LoginPayload): Promise<AuthSession> {
    const response = await apiRequest<AuthSession>(AUTH_ENDPOINTS.login, {
      method: 'POST',
      body: JSON.stringify(payload),
    })

    if (!response.data?.user || !response.data.accessToken || !response.data.refreshToken) {
      throw new ApiError('Login response is missing session data', 500)
    }

    return response.data
  },

  async forgotPassword(email: string) {
    await apiRequest<Record<string, never>>(AUTH_ENDPOINTS.forgotPassword, {
      method: 'POST',
      body: JSON.stringify({ email }),
    })
  },

  async resetPassword(payload: ResetPasswordPayload) {
    await apiRequest<Record<string, never>>(AUTH_ENDPOINTS.resetPassword, {
      method: 'POST',
      body: JSON.stringify(payload),
    })
  },

  async refreshToken(refreshToken: string) {
    const response = await apiRequest<TokenPair>(AUTH_ENDPOINTS.refreshToken, {
      method: 'POST',
      body: JSON.stringify({ refreshToken }),
    })

    if (!response.data?.accessToken || !response.data.refreshToken) {
      throw new ApiError('Refresh response is missing tokens', 500)
    }

    return response.data
  },

  async changePassword(payload: ChangePasswordPayload, accessToken: string) {
    await apiRequest<Record<string, never>>(AUTH_ENDPOINTS.changePassword, {
      method: 'POST',
      accessToken,
      body: JSON.stringify(payload),
    })
  },

  async logout(accessToken: string) {
    await apiRequest<Record<string, never>>(AUTH_ENDPOINTS.logout, {
      method: 'POST',
      accessToken,
    })
  },

  async validateToken(accessToken: string) {
    const response = await apiRequest<AuthUser>(AUTH_ENDPOINTS.validateToken, {
      method: 'GET',
      accessToken,
    })

    return response.user || response.data
  },
}
