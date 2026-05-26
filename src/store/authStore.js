import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { decodeToken } from '../auth/auth';

const initialState = {
  accessToken:  '',
  refreshToken: '',
  user: null,
};

// ถ้ารันใน Cypress ใช้ localStorage, production ใช้ sessionStorage
const storage = createJSONStorage(() =>
  typeof window !== 'undefined' && window.Cypress
    ? localStorage
    : sessionStorage
)

const useAuthStore = create(
  persist(
    (set) => ({
      ...initialState,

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
      name: 'auth-store',
      storage,
    }
  )
);

export default useAuthStore;