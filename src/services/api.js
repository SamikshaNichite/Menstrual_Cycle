const BASE_URL = 'http://localhost:5000/api'

const getHeaders = () => ({
  'Content-Type': 'application/json',
  Authorization: `Bearer ${localStorage.getItem('token') || ''}`
})

const api = {
  post: (path, body) =>
    fetch(`${BASE_URL}${path}`, { method: 'POST', headers: getHeaders(), body: JSON.stringify(body) }).then(r => r.json()),

  get: (path) =>
    fetch(`${BASE_URL}${path}`, { headers: getHeaders() }).then(r => r.json()),

  put: (path, body) =>
    fetch(`${BASE_URL}${path}`, { method: 'PUT', headers: getHeaders(), body: JSON.stringify(body) }).then(r => r.json()),

  delete: (path) =>
    fetch(`${BASE_URL}${path}`, { method: 'DELETE', headers: getHeaders() }).then(r => r.json()),
}

export default api
