import apiClient from './apiClient';
import { dummyTools } from './dummyData';

export const toolService = {
    // Public Endpoint Views
    getTools: async (params = {}) => {
        try {
            const response = await apiClient.get('/tools', { params });
            return response.data;
        } catch (error) {
            console.warn('Backend unavailable, displaying dummy tools.', error);
            return { data: dummyTools, meta: { total: dummyTools.length } };
        }
    },
    getFeaturedTools: async () => {
        try {
            const response = await apiClient.get('/tools/featured');
            return response.data;
        } catch (error) {
            console.warn('Backend unavailable, displaying featured dummy tools.', error);
            return { data: dummyTools.slice(0, 3) };
        }
    },
    getToolBySlug: async (slug) => {
        try {
            const response = await apiClient.get(`/tools/${slug}`);
            return response.data;
        } catch (error) {
            console.warn('Backend unavailable, displaying dummy tool.', error);
            const tool = dummyTools.find(t => t.slug === slug) || dummyTools[0];
            return { data: tool };
        }
    },

    // Admin CMS Database Mutations
    getAdminTools: async (params = {}) => {
        const response = await apiClient.get('/admin/tools', { params });
        return response.data;
    },
    getAdminToolById: async (id) => {
        const response = await apiClient.get(`/admin/tools/${id}`);
        return response.data;
    },
    createTool: async (data) => {
        const response = await apiClient.post('/admin/tools', data);
        return response.data;
    },
    updateTool: async (id, data) => {
        const response = await apiClient.put(`/admin/tools/${id}`, data);
        return response.data;
    },
    deleteTool: async (id) => {
        const response = await apiClient.delete(`/admin/tools/${id}`);
        return response.data;
    }
};
