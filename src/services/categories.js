import { api } from '../api/client';

export const getCategories = () =>
  api.get('/v1/categories');

export const getCategoryById = (id) =>
  api.get(`/v1/categories/${id}`);
