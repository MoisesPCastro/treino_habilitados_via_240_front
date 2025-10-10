import axios from 'axios'

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    Authorization: `Bearer ${import.meta.env.VITE_API_TOKEN}`,
  },
})


api.interceptors.request.use((config) => {
    const token = localStorage.getItem('api_token') || import.meta.env.VITE_API_TOKEN
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
})
