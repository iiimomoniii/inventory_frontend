import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { decodeToken } from '../auth/auth';

const initialState = {
  accessToken:  '',
  refreshToken: '',
  user: null, // { username, name, role }
};

const useAuthStore = create(
  persist(
    (set) => ({
      ...initialState,

      // Actions
      setTokens: (accessToken, refreshToken) => {
        const payload = decodeToken(accessToken);
        set({
          accessToken,
          refreshToken,
          user: {
            username: payload?.preferred_username || '',
            name:     payload?.name               || '',
            role:     payload?.role               || 'user',
          },
        });
      },

      clearAuth: () => set(initialState),
    }),
    {
      name:    'auth-store',
      storage: {
        getItem:    (key) => sessionStorage.getItem(key),
        setItem:    (key, val) => sessionStorage.setItem(key, val),
        removeItem: (key) => sessionStorage.removeItem(key),
      },
    }
  )
);

export default useAuthStore;
