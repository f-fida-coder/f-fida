import apiClient from './apiClient';

export const authService = {
    login: async (email, password) => {
        try {
            const response = await apiClient.post('/auth/login', { email, password });
            const { token, user } = response.data.data;
            localStorage.setItem('adminToken', token);
            localStorage.setItem('adminUser', JSON.stringify(user));
            return { token, user };
        } catch (error) {
            const message = error.response?.data?.message || 'Login failed';
            throw new Error(message);
        }
    },
    logout: async () => {
        try {
            await apiClient.post('/admin/auth/logout');
        } catch (error) {
            console.error('Logout error', error);
        } finally {
            localStorage.removeItem('adminToken');
            localStorage.removeItem('adminUser');
        }
    },
    isAuthenticated: () => {
        return !!localStorage.getItem('adminToken');
    },
    getUser: () => {
        try {
            return JSON.parse(localStorage.getItem('adminUser'));
        } catch (e) {
            return null;
        }
    }
};
export default authService;
