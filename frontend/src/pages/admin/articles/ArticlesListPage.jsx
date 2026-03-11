import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { articleService } from '../../../services/articleService';
import DataTable from '../../../components/admin/ui/DataTable';
import StatusBadge from '../../../components/admin/ui/StatusBadge';
import Button from '../../../components/ui/Button';
import Loader from '../../../components/states/Loader';

const ArticlesListPage = () => {
    const [data, setData] = useState([]);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    const loadArticles = () => {
        setLoading(true);
        articleService.getAdminArticles()
            .then(res => { setData(res.data || []); setLoading(false); })
            .catch(() => setLoading(false));
    };

    useEffect(() => {
        loadArticles();
    }, []);

    const handleDelete = async (id, title) => {
        const confirmDelete = window.confirm(`Are you sure you want to delete the article "${title}"? This action cannot be undone.`);
        if (confirmDelete) {
            try {
                await articleService.deleteArticle(id);
                loadArticles();
            } catch (error) {
                alert(error.response?.data?.message || 'Failed to delete article');
            }
        }
    };

    const columns = [
        { label: 'Title', key: 'title', render: (row) => <strong>{row.title}</strong> },
        { label: 'Slug', key: 'slug' },
        { label: 'Category', key: 'category_id' },
        { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status || 'published'} /> },
        {
            label: 'Actions', key: 'actions', render: (row) => (
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <Button variant="outline" onClick={(e) => { e.stopPropagation(); navigate(`/admin/articles/${row.id}/edit`); }} style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Edit</Button>
                    <Button variant="outline" onClick={(e) => { e.stopPropagation(); handleDelete(row.id, row.title); }} style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem', color: 'red', borderColor: 'red' }}>Delete</Button>
                </div>
            )
        }
    ];

    return (
        <div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                <h1 style={{ margin: 0, fontSize: '2rem' }}>Articles Management</h1>
                <Button variant="primary" onClick={() => navigate('/admin/articles/new')}>+ Create New Article</Button>
            </div>

            {loading ? <Loader /> : <DataTable columns={columns} data={data} />}
        </div>
    );
};

export default ArticlesListPage;
