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

export async function fetchProjects(params = {}) {
  const query = new URLSearchParams();
  if (params.search) query.set('search', params.search);
  if (params.category && params.category !== 'all') query.set('category', params.category);
  if (params.status && params.status !== 'all') query.set('status', params.status);

  const qs = query.toString();
  const res = await fetch(`${API_BASE}/projects${qs ? `?${qs}` : ''}`, {
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function fetchProjectBySlug(slugOrId) {
  const res = await fetch(`${API_BASE}/projects/${encodeURIComponent(slugOrId)}`, {
    credentials: 'include',
  });
  return parseResponse(res);
}

export async function createProject(formData) {
  const res = await fetch(`${API_BASE}/projects`, {
    method: 'POST',
    credentials: 'include',
    body: formData,
  });
  return parseResponse(res);
}

export async function updateProject(id, formData) {
  const res = await fetch(`${API_BASE}/projects/${id}`, {
    method: 'PUT',
    credentials: 'include',
    body: formData,
  });
  return parseResponse(res);
}

export async function toggleProjectStatus(id, status) {
  const res = await fetch(`${API_BASE}/projects/${id}/status`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    credentials: 'include',
    body: JSON.stringify({ status }),
  });
  return parseResponse(res);
}

export async function deleteProject(id) {
  const res = await fetch(`${API_BASE}/projects/${id}`, {
    method: 'DELETE',
    credentials: 'include',
  });
  return parseResponse(res);
}
