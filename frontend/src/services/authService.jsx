import { create as createAxiosClient } from 'axios'

const AUTH_STORAGE_KEYS = {
  access: 'accessToken',
  refresh: 'refreshToken',
  user: 'authUser',
}

const ROLE_DASHBOARD_ROUTES = {
  SUPER_ADMIN: '/super-admin/dashboard',
}

const apiClient = createAxiosClient({
  baseURL: import.meta.env.VITE_API_BASE_URL || '/api',
  headers: {
    'Content-Type': 'application/json',
  },
})

apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem(AUTH_STORAGE_KEYS.access)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export function getDashboardRouteByRole(role) {
  return ROLE_DASHBOARD_ROUTES[role] || '/super-admin/dashboard'
}

export function getStoredAuth() {
  const accessToken = localStorage.getItem(AUTH_STORAGE_KEYS.access)
  const rawUser = localStorage.getItem(AUTH_STORAGE_KEYS.user)

  let user = null
  if (rawUser) {
    try {
      user = JSON.parse(rawUser)
    } catch {
      user = null
    }
  }

  return {
    accessToken,
    user,
    isAuthenticated: Boolean(accessToken && user?.username),
  }
}

export async function loginWithCredentials({ username, password }) {
  const response = await apiClient.post('/accounts/login/', {
    username,
    password,
  })

  const data = response.data
  if (data?.access) {
    localStorage.setItem(AUTH_STORAGE_KEYS.access, data.access)
  }
  if (data?.refresh) {
    localStorage.setItem(AUTH_STORAGE_KEYS.refresh, data.refresh)
  }
  if (data?.username) {
    localStorage.setItem(
      AUTH_STORAGE_KEYS.user,
      JSON.stringify({
        username: data.username,
        role: data.role ?? null,
      })
    )
  }

  return data
}

export async function getUserProfile() {
  const response = await apiClient.get('/accounts/profile/')
  return response.data
}

export function logoutUser() {
  localStorage.removeItem(AUTH_STORAGE_KEYS.access)
  localStorage.removeItem(AUTH_STORAGE_KEYS.refresh)
  localStorage.removeItem(AUTH_STORAGE_KEYS.user)
}

export function getSocialLoginUrl(provider) {
  const base = import.meta.env.VITE_API_BASE_URL || '/api'
  return `${base}/accounts/${provider}/login/`
}

export default apiClient
