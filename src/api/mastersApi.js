const API_BASE = `${(import.meta.env.VITE_API_URL || '').replace(/\/$/, '')}/api`;

async function parseResponse(res) {
  const contentType = res.headers.get('content-type') || '';
  if (!contentType.includes('application/json')) {
    const error = new Error('API endpoint did not return JSON');
    error.status = res.status || 502;
    throw error;
  }
  const data = await res.json();
  if (!res.ok) {
    const error = new Error(data.error || `Request failed (${res.status})`);
    error.status = res.status;
    throw error;
  }
  return data;
}

export async function fetchHealth() {
  const res = await fetch(`${API_BASE}/health`, { credentials: 'include' });
  return parseResponse(res);
}

export async function fetchCategories() {
  const res = await fetch(`${API_BASE}/categories`, { credentials: 'include' });
  return parseResponse(res);
}

export async function createCategory(payload) {
  const res = await fetch(`${API_BASE}/categories`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function updateCategory(id, payload) {
  const res = await fetch(`${API_BASE}/categories/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify(payload),
  });
  return parseResponse(res);
}

export async function deleteCategory(id) {
  const res = await fetch(`${API_BASE}/categories/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function fetchActivities(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.category_id && params.category_id !== 'all') {
    query.set('category_id', String(params.category_id));
  }
  if (params.subject && params.subject !== 'all') {
    query.set('subject', String(params.subject));
  }
  if (params.year && params.year !== 'all') query.set('year', String(params.year));
  if (params.sort) query.set('sort', params.sort);
  if (params.status && params.status !== 'all') query.set('status', params.status);

  const qs = query.toString();
  const res = await fetch(`${API_BASE}/activities${qs ? `?${qs}` : ''}`, {
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function fetchActivityById(id) {
  const res = await fetch(`${API_BASE}/activities/${id}`, {
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function createActivity(formData) {
  const res = await fetch(`${API_BASE}/activities`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });
  return parseResponse(res);
}

export async function updateActivity(id, formData) {
  const res = await fetch(`${API_BASE}/activities/${id}`, {
    method: 'PUT',
    credentials: 'include',
    body: formData,
  });
  return parseResponse(res);
}

export async function deleteActivity(id) {
  const res = await fetch(`${API_BASE}/activities/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function loginAdmin(email, password) {
  const res = await fetch(`${API_BASE}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ email, password }),
  });
  return parseResponse(res);
}

export async function logoutAdmin() {
  const res = await fetch(`${API_BASE}/auth/logout`, {
    method: 'POST',
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function fetchCurrentUser() {
  const res = await fetch(`${API_BASE}/auth/me`, {
    credentials: 'include',
  });
  return parseResponse(res);
}
