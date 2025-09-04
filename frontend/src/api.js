const BASE_URL = 'http://localhost:8080/api';

function getAuthHeaders() {
  const token = localStorage.getItem('token');
  if (!token) return {};
  return { 'Authorization': `Bearer ${token}` };
}

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
      ...getAuthHeaders()
    }
  });
  if (res.status === 204) return null;
  const text = await res.text();
  let data;
  try { data = text ? JSON.parse(text) : null; } catch { data = text; }
  if (!res.ok) {
    throw new Error(data?.message || data?.error || res.statusText);
  }
  return data;
}

export const api = {
  signup: (username, password, role) =>
    request('/auth/signup', { method:'POST', body: JSON.stringify({ username, password, role }) }),
  login: (username, password) =>
    request('/auth/login', { method:'POST', body: JSON.stringify({ username, password }) }),
  createDonor: (payload) =>
    request('/donors', { method:'POST', body: JSON.stringify(payload) }),
  listDonors: (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.bloodGroup) params.append('bloodGroup', filters.bloodGroup);
    if (filters.city) params.append('city', filters.city);
    if (filters.availability !== '' && filters.availability != null) params.append('availability', filters.availability);
    const qs = params.toString() ? `?${params}` : '';
    return request(`/donors${qs}`);
  },
  getDonor: (id) => request(`/donors/${id}`),
  updateDonor: (id, payload) =>
    request(`/donors/${id}`, { method:'PUT', body: JSON.stringify(payload) }),
  deleteDonor: (id) =>
    request(`/donors/${id}`, { method:'DELETE' }),
  setAvailability: (id, value) =>
    request(`/donors/${id}/availability?value=${value}`, { method:'PATCH' })
};