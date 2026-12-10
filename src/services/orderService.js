import { apiClient } from './apiClient.js'

export const orderService = {
  getOrder: (orderId) => apiClient.get(`/orders/${orderId}`),
  listNegotiations: (params) => apiClient.get('/negotiations', { params }),
  getDeliveryTracking: (orderId) => apiClient.get(`/orders/${orderId}/tracking`),
}
