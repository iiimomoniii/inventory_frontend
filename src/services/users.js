import { api } from '../api/client';

export const createUser = (payload) =>
  api.post('/v1/users/create', payload);
