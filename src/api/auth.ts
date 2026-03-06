import { http } from './http'

export type TokenResponse = { accessToken: string }

export async function register(email: string, password: string) {
  const { data } = await http.post<TokenResponse>('/api/auth/register', { email, password })
  return data
}

export async function login(email: string, password: string) {
  const { data } = await http.post<TokenResponse>('/api/auth/login', { email, password })
  return data
}
