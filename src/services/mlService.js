import axios from 'axios'

const mlClient = axios.create({
  baseURL: import.meta.env.VITE_ML_API_BASE_URL || 'http://localhost:8000',
  timeout: 20000,
})

export const mlService = {
  getPriceForecast: (payload) => mlClient.post('/forecast/price', payload),
  getSellAdvisor: (payload) => mlClient.post('/advisor/best-time', payload),
}
