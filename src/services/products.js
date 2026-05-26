import { api } from '../api/client';

export const searchProducts = (payload) =>
  api.post('/v1/products/search', payload);

export const getProductById = (id) =>
  api.get(`/v1/products/${id}`);

export const createProduct = (payload) =>
  api.post('/v1/products/create', payload);

export const updateProduct = (id, payload) =>
  api.put(`/v1/products/update/${id}`, payload);

export const deleteProduct = (id) =>
  api.del(`/v1/products/delete/${id}`);
