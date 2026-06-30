import { AUTH_SESSION_STORAGE_KEY } from '../constants/auth'
import { AuthSession } from '../models/auth'

export function loadStoredSession(): AuthSession | null {
  const raw = localStorage.getItem(AUTH_SESSION_STORAGE_KEY)
  if (!raw) return null

  try {
    const parsed = JSON.parse(raw) as AuthSession
    if (!parsed.user || !parsed.accessToken || !parsed.refreshToken) return null
    return parsed
  } catch {
    localStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
    return null
  }
}

export function storeSession(session: AuthSession) {
  localStorage.setItem(AUTH_SESSION_STORAGE_KEY, JSON.stringify(session))
}

export function clearStoredSession() {
  localStorage.removeItem(AUTH_SESSION_STORAGE_KEY)
}
