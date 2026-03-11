import apiClient from './apiClient';

export const pageService = {
  getPageBySlug: async (slug) => {
    const response = await apiClient.get(`/pages/${slug}`);
    return response.data;
 }
 };

