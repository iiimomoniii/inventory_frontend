import { login as loginApi, logout as logoutApi } from '../api/client';

export const loginService = (username, password) =>
  loginApi(username, password);

export const logoutService = (refreshToken) =>
  logoutApi(refreshToken);
