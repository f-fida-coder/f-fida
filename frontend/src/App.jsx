import React from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';

/* --- Public Pages --- */
import HomePage from './pages/HomePage';
import ArticlesPage from './pages/ArticlesPage';
import SingleArticlePage from './pages/SingleArticlePage';
import ToolsPage from './pages/ToolsPage';
import SingleToolPage from './pages/SingleToolPage';
import CategoryPage from './pages/CategoryPage';
import StaticPage from './pages/StaticPage';
import NotFoundPage from './pages/NotFoundPage';

/* --- Layout Components --- */
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

/* --- Admin Pages --- */
import LoginPage from './pages/admin/LoginPage';
import AuthGuard from './components/auth/AuthGuard';
import AdminLayout from './components/admin/layout/AdminLayout';
import DashboardPage from './pages/admin/DashboardPage';
import ArticlesListPage from './pages/admin/articles/ArticlesListPage';
import ArticleCreatePage from './pages/admin/articles/ArticleCreatePage';
import ArticleEditPage from './pages/admin/articles/ArticleEditPage';
import ToolsListPage from './pages/admin/tools/ToolsListPage';
import ToolCreatePage from './pages/admin/tools/ToolCreatePage';
import ToolEditPage from './pages/admin/tools/ToolEditPage';
import CategoriesPage from './pages/admin/taxonomies/CategoriesPage';
import TagsPage from './pages/admin/taxonomies/TagsPage';
import PagesListPage from './pages/admin/pages/PagesListPage';
import PageEditPage from './pages/admin/pages/PageEditPage';
import MediaLibraryPage from './pages/admin/media/MediaLibraryPage';
import SettingsPage from './pages/admin/settings/SettingsPage';

const App = () => {
    const location = useLocation();
    const isAdminRoute = location.pathname.startsWith('/admin') && location.pathname !== '/admin/login';

    return (
        <div className="app-container">
            {/* Conditionally hide public header/footer on admin routes */}
            {!isAdminRoute && location.pathname !== '/admin/login' && (
                <Navbar />
            )}

            <main className="main-content" style={{ display: 'flex', flexDirection: 'column', flex: 1 }}>
                <Routes>
                    {/* Public Routes */}
                    <Route path="/" element={<HomePage />} />
                    <Route path="/articles" element={<ArticlesPage />} />
                    <Route path="/articles/:slug" element={<SingleArticlePage />} />
                    <Route path="/tools" element={<ToolsPage />} />
                    <Route path="/tools/:slug" element={<SingleToolPage />} />
                    <Route path="/category/:slug" element={<CategoryPage />} />
                    <Route path="/p/:slug" element={<StaticPage />} />

                    {/* Admin Login Route */}
                    <Route path="/admin/login" element={<LoginPage />} />

                    {/* Protected Admin Routes */}
                    <Route element={<AuthGuard />}>
                        <Route path="/admin" element={<AdminLayout />}>
                            <Route index element={<DashboardPage />} />
                            <Route path="articles" element={<ArticlesListPage />} />
                            <Route path="articles/new" element={<ArticleCreatePage />} />
                            <Route path="articles/:id/edit" element={<ArticleEditPage />} />
                            <Route path="tools" element={<ToolsListPage />} />
                            <Route path="tools/new" element={<ToolCreatePage />} />
                            <Route path="tools/:id/edit" element={<ToolEditPage />} />
                            <Route path="categories" element={<CategoriesPage />} />
                            <Route path="tags" element={<TagsPage />} />
                            <Route path="pages" element={<PagesListPage />} />
                            <Route path="pages/new" element={<PageEditPage />} />
                            <Route path="pages/:id/edit" element={<PageEditPage />} />
                            <Route path="media" element={<MediaLibraryPage />} />
                            <Route path="settings" element={<SettingsPage />} />
                        </Route>
                    </Route>

                    {/* Fallback 404 */}
                    <Route path="*" element={<NotFoundPage />} />
                </Routes>
            </main>

            {!isAdminRoute && location.pathname !== '/admin/login' && (
                <Footer />
            )}
        </div>
    );
};

export default App;
