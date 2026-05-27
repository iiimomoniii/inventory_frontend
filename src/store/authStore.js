import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { decodeToken } from '../auth/auth';

const initialState = {
  accessToken:  '',
  refreshToken: '',
  user: null,
};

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
      name:    'auth-store',
      storage: createJSONStorage(() => sessionStorage), // ← sessionStorage ตรงๆ
    }
  )
);

export default useAuthStore;