import axios from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
})

apiClient.interceptors.request.use((config) => {
  try {
    const session = JSON.parse(sessionStorage.getItem('kairos_dev_session'))
    if (session?.accessToken && session.accessToken !== 'development-session') {
      config.headers.Authorization = `Bearer ${session.accessToken}`
    }
  } catch {
    // Authentication data is isolated and optional until the backend is connected.
  }
  config.headers['X-Request-ID'] = crypto.randomUUID()
  return config
})

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    const response = error.response
    return Promise.reject({
      status: response?.status ?? 0,
      code: response?.data?.code ?? 'NETWORK_ERROR',
      message: response?.data?.message ?? error.message ?? 'Unable to complete the request.',
      fields: response?.data?.fields ?? {},
      originalError: error,
    })
  },
)
