import { apiClient } from './apiClient.js'

export const farmerService = {
  listCrops: (params) => apiClient.get('/farmer/crops', { params }),
  getCrop: (cropId) => apiClient.get(`/farmer/crops/${cropId}`),
  createCrop: (payload) => apiClient.post('/farmer/crops', payload),
  updateCrop: (cropId, payload) => apiClient.put(`/farmer/crops/${cropId}`, payload),
  listListings: (params) => apiClient.get('/farmer/listings', { params }),
  listOrders: (params) => apiClient.get('/farmer/orders', { params }),
}
