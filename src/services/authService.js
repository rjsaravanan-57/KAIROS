import { apiClient } from './apiClient.js'

export const authService = {
  login: (payload) => apiClient.post('/auth/login', payload),
  register: (payload) => apiClient.post('/auth/register', payload),
  forgotPassword: (payload) => apiClient.post('/auth/forgot-password', payload),
  verifyOtp: (payload) => apiClient.post('/auth/verify-otp', payload),
  resetPassword: (payload) => apiClient.post('/auth/reset-password', payload),
  logout: () => apiClient.post('/auth/logout'),
}
