import useAuthStore from '../store/authStore';

export function decodeToken(token) {
  try {
    const payload = token.split('.')[1];
    return JSON.parse(atob(payload));
  } catch {
    return null;
  }
}

// ดึง user จาก zustand store แทน localStorage
export function getCurrentUser() {
  return useAuthStore.getState().user;
}

export function isAdmin() {
  const user = getCurrentUser();
  return user?.role === 'admin';
}
