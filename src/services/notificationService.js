import { apiClient } from './apiClient.js'

export const notificationService = {
  list: (params) => apiClient.get('/notifications', { params }),
  markRead: (notificationId) => apiClient.patch(`/notifications/${notificationId}/read`),
  markAllRead: () => apiClient.patch('/notifications/read-all'),
}
