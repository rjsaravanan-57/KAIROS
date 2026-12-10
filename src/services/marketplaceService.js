import { apiClient } from './apiClient.js'

export const marketplaceService = {
  search: (params) => apiClient.get('/marketplace/search', { params }),
  getListing: (listingId) => apiClient.get(`/marketplace/listings/${listingId}`),
  createListing: (payload) => apiClient.post('/marketplace/listings', payload),
}
