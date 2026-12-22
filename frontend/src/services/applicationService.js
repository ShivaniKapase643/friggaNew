import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
})

function unwrap(response) {
  return response.data
}

export const applicationService = {
  async list(params = {}) {
    return unwrap(await api.get('/applications', { params }))
  },
  async get(id) {
    return unwrap(await api.get(`/applications/${id}`))
  },
  async create(payload) {
    return unwrap(await api.post('/applications', payload))
  },
  async update(id, payload) {
    return unwrap(await api.put(`/applications/${id}`, payload))
  },
  async remove(id) {
    return unwrap(await api.delete(`/applications/${id}`))
  },
  async stats() {
    return unwrap(await api.get('/applications/stats'))
  },
}

export function getErrorMessage(error) {
  return error.response?.data?.message || (error.code === 'ECONNABORTED'
    ? 'The server took too long to respond. Please try again.'
    : 'Could not connect to JobTrack. Check that the API server is running.')
}
