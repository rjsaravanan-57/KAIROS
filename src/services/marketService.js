import { apiClient } from './apiClient.js'

export const marketService = {
  getPrices: (params) => apiClient.get('/market/prices', { params }),
  compareMandis: (params) => apiClient.get('/market/compare', { params }),
  getInsights: (params) => apiClient.get('/market/insights', { params }),
}
