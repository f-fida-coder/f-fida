import apiClient from './apiClient';

export const categoryService = {
  getCategories: async () => {
    const response = await apiClient.get('/categories');
    return response.data;
 },
  getToolCategories: async () => {
    const response = await apiClient.get('/tool-categories');
    return response.data;
 }
 };

