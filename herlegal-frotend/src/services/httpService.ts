import { API_BASE_URL, AUTH_API_PREFIX } from '../constants/auth'
import { ApiEnvelope } from '../models/auth'

type RequestOptions = RequestInit & {
  accessToken?: string | null
}

export class ApiError extends Error {
  status: number

  constructor(message: string, status: number) {
    super(message)
    this.name = 'ApiError'
    this.status = status
  }
}

export function buildApiUrl(path: string) {
  return `${API_BASE_URL}${AUTH_API_PREFIX}${path}`
}

async function parseResponse<T>(response: Response): Promise<ApiEnvelope<T>> {
  const text = await response.text()
  if (!text) return {}

  try {
    return JSON.parse(text) as ApiEnvelope<T>
  } catch {
    throw new ApiError('Server returned an invalid response', response.status)
  }
}

export async function apiRequest<T>(path: string, options: RequestOptions = {}): Promise<ApiEnvelope<T>> {
  const headers = new Headers(options.headers)
  headers.set('Accept', 'application/json')

  if (options.body && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json')
  }

  if (options.accessToken) {
    headers.set('Authorization', `Bearer ${options.accessToken}`)
  }

  const url = buildApiUrl(path)
  let response: Response

  try {
    response = await fetch(url, { ...options, headers })
  } catch {
    throw new ApiError(`Could not reach backend at ${url}`, 0)
  }

  const payload = await parseResponse<T>(response)

  if (!response.ok) {
    throw new ApiError(payload.message || 'Request failed', response.status)
  }

  return payload
}
