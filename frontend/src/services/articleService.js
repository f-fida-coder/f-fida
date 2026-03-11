import apiClient from './apiClient';
import { dummyArticles } from './dummyData';

export const articleService = {
    // Public
    getArticles: async (params = {}) => {
        try {
            const response = await apiClient.get('/articles', { params });
            return response.data;
        } catch (error) {
            console.warn("Backend unavailable, displaying dummy articles.", error);
            return { data: dummyArticles, meta: { total: dummyArticles.length } };
        }
    },
    getArticleBySlug: async (slug) => {
        try {
            const response = await apiClient.get(`/articles/${slug}`);
            return response.data;
        } catch (error) {
            console.warn("Backend unavailable, displaying dummy article.", error);
            const article = dummyArticles.find(a => a.slug === slug) || dummyArticles[0];
            return { data: article };
        }
    },
    // Admin
    getAdminArticles: async (params = {}) => {
        const response = await apiClient.get('/admin/articles', { params });
        return response.data;
    },
    getAdminArticleById: async (id) => {
        const response = await apiClient.get(`/admin/articles/${id}`);
        return response.data;
    },
    createArticle: async (data) => {
        const response = await apiClient.post('/admin/articles', data);
        return response.data;
    },
    updateArticle: async (id, data) => {
        const response = await apiClient.put(`/admin/articles/${id}`, data);
        return response.data;
    },
    deleteArticle: async (id) => {
        const response = await apiClient.delete(`/admin/articles/${id}`);
        return response.data;
    }
};
export default articleService;
