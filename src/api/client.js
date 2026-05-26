import useAuthStore from '../store/authStore';

const API = process.env.REACT_APP_API_URL || 'http://localhost:8080';

export class ApiError extends Error {
  constructor(data) {
    super(data?.data?.messageEN || data?.message || 'Error');
    this.data   = data?.data;
    this.status = data?.status;
  }
}

async function request(method, path, body) {
  // ดึง token จาก zustand store
  const token = useAuthStore.getState().accessToken;
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };

  const res = await fetch(API + path, {
    method,
    headers,
    body: body ? JSON.stringify(body) : undefined,
  });

  const data = await res.json();
  if (!res.ok) throw new ApiError(data);
  return data;
}

export const api = {
  get:  (path)       => request('GET',    path),
  post: (path, body) => request('POST',   path, body),
  put:  (path, body) => request('PUT',    path, body),
  del:  (path)       => request('DELETE', path),
};

export async function login(username, password) {
  const res = await fetch(API + '/auth/token', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ username, password }),
  });
  const data = await res.json();
  if (!res.ok) throw new ApiError(data);
  return data.data;
}

export async function logout(refreshToken) {
  await fetch(API + '/auth/logout', {
    method:  'POST',
    headers: { 'Content-Type': 'application/json' },
    body:    JSON.stringify({ refreshToken }),
  });
}
