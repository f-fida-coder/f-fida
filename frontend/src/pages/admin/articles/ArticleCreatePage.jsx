import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { articleService } from '../../../services/articleService';
import TextInput from '../../../components/admin/ui/TextInput';
import Textarea from '../../../components/admin/ui/Textarea';
import Select from '../../../components/admin/ui/Select';
import SEOFields from '../../../components/admin/shared/SEOFields';
import ImageUploader from '../../../components/admin/shared/ImageUploader';
import Button from '../../../components/ui/Button';

const ArticleCreatePage = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const isEditMode = Boolean(id);

    const [formData, setFormData] = useState({
        title: '', slug: '', excerpt: '', content: '', status: 'draft',
        youtube_url: '', featured_image: null,
        meta_title: '', meta_description: '', target_keyword: '', canonical_url: ''
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        if (isEditMode) {
            setLoading(true);
            articleService.getAdminArticleById(id)
                .then(res => {
                    if (res.data) {
                        setFormData(prev => ({ ...prev, ...res.data }));
                    }
                    setLoading(false);
                })
                .catch(err => {
                    setError('Failed to load article details.');
                    setLoading(false);
                });
        }
    }, [id, isEditMode]);


    const handleChange = (e) => {
        const { id, value } = e.target;
        setFormData(prev => ({ ...prev, [id]: value }));
    };

    const handleSEOChange = (seoData) => {
        setFormData(prev => ({ ...prev, ...seoData }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError(null);
        try {
            if (isEditMode) {
                await articleService.updateArticle(id, formData);
            } else {
                await articleService.createArticle(formData);
            }
            navigate('/admin/articles');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to save article');
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: '900px', margin: '0 auto' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                <h1 style={{ margin: 0 }}>{isEditMode ? 'Edit Article' : 'Create New Article'}</h1>
                <Button variant="outline" onClick={() => navigate('/admin/articles')}>Cancel</Button>
            </div>

            {error && <div style={{ color: 'red', marginBottom: '1rem', padding: '1rem', backgroundColor: '#ffebe9', borderRadius: '4px' }}>{error}</div>}

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2rem', alignItems: 'start' }} className="admin-form-grid">
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'var(--bg-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                        <TextInput id="title" label="Article Title" value={formData.title} onChange={handleChange} required />
                        <TextInput id="slug" label="URL Slug" value={formData.slug} onChange={handleChange} hint="Leave blank to auto-generate." />
                        <Textarea id="excerpt" label="Excerpt" value={formData.excerpt} onChange={handleChange} rows={3} hint="Short summary for listed views." />
                        <Textarea id="content" label="Main Content" value={formData.content} onChange={handleChange} rows={12} required />
                        <TextInput id="youtube_url" label="YouTube Tutorial URL" value={formData.youtube_url} onChange={handleChange} type="url" hint="Optional embedded tutorial." />

                        <SEOFields data={formData} onChange={handleSEOChange} />
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                            <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem' }}>Publishing</h3>
                            <Select id="status" label="Status" value={formData.status} onChange={handleChange} options={[
                                { value: 'draft', label: 'Draft' }, { value: 'published', label: 'Published' }
                            ]} />
                            <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '1rem' }} disabled={loading}>
                                {loading ? 'Saving...' : 'Save Article'}
                            </Button>
                        </div>

                        <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
                            <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem' }}>Media</h3>
                            <ImageUploader label="Featured Image" value={formData.featured_image} onChange={(val) => setFormData(prev => ({ ...prev, featured_image: val }))} />
                        </div>
                    </div>

                </div>
            </form>
            {/* Native injection for dynamic CMS UI layout logic cleanly */}
            <style>{`
                @media (min-width: 1024px) {
                  .admin-form-grid { grid-template-columns: 1fr 340px !important; }
                }
            `}</style>
        </div>
    );
};

export default ArticleCreatePage;
