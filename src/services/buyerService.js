import { apiClient } from './apiClient.js'

export const buyerService = {
  discoverCrops: (params) => apiClient.get('/buyer/crops', { params }),
  listRequests: (params) => apiClient.get('/buyer/purchase-requests', { params }),
  createRequest: (payload) => apiClient.post('/buyer/purchase-requests', payload),
  listOrders: (params) => apiClient.get('/buyer/orders', { params }),
  listSuppliers: (params) => apiClient.get('/buyer/suppliers', { params }),
}
