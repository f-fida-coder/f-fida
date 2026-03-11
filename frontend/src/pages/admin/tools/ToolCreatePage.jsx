import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextInput from '../../../components/admin/ui/TextInput';
import Textarea from '../../../components/admin/ui/Textarea';
import Select from '../../../components/admin/ui/Select';
import Checkbox from '../../../components/admin/ui/Checkbox';
import SEOFields from '../../../components/admin/shared/SEOFields';
import ImageUploader from '../../../components/admin/shared/ImageUploader';
import Button from '../../../components/ui/Button';

const ToolCreatePage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', slug: '', description: '', excerpt: '', status: 'draft',
    tool_type: 'saas', pricing_type: 'freemium', external_url: '', demo_url: '', tutorial_url: '', featured: false,
    logo_image: null,
    meta_title: '', meta_description: '', target_keyword: '', canonical_url: ''
 });

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFormData(prev => ({ ...prev, [id]: value }));
 };

  const handleSEOChange = (seoData) => {
    setFormData(prev => ({ ...prev, ...seoData }));
 };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Saving Tool Structure...", formData);
    navigate('/admin/tools');
  };

  return (
    <div style={{ maxWidth: '900px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <h1 style={{ margin: 0 }}>Add New Tool</h1>
        <Button variant="outline" onClick={() => navigate('/admin/tools')}>Cancel</Button>
      </div>

      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2rem', alignItems: 'start' }} className="admin-form-grid">
         
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'var(--bg-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
            <TextInput id="title" label="Tool Name" value={formData.title} onChange={handleChange} required />
            <TextInput id="slug" label="URL Slug" value={formData.slug} onChange={handleChange} hint="Leave blank to auto-generate." />
            <Textarea id="excerpt" label="Short Description" value={formData.excerpt} onChange={handleChange} rows={2} required />
            <Textarea id="description" label="Full Description" value={formData.description} onChange={handleChange} rows={6} />
           
            <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', gap: '1rem' }} className="admin-responsive-cols">
              <Select id="pricing_type" label="Pricing Model" value={formData.pricing_type} onChange={handleChange} options={[
                { value: 'free', label: 'Free' }, { value: 'freemium', label: 'Freemium' }, { value: 'paid', label: 'Paid' }, { value: 'custom', label: 'Custom' }
              ]} />
              <Select id="tool_type" label="Tool Origin" value={formData.tool_type} onChange={handleChange} options={[
                { value: 'saas', label: 'SaaS Platform' }, { value: 'external', label: 'External Resource' }, { value: 'own', label: 'Built In-House' }
              ]} />
            </div>

            <TextInput id="external_url" label="External Website URL" value={formData.external_url} onChange={handleChange} type="url" />
            <TextInput id="demo_url" label="Demo URL" value={formData.demo_url} onChange={handleChange} type="url" />
            <TextInput id="tutorial_url" label="Tutorial URL" value={formData.tutorial_url} onChange={handleChange} type="url" />
           
            <SEOFields data={formData} onChange={handleSEOChange} />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
              <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem' }}>Publishing</h3>
              <Select id="status" label="Status" value={formData.status} onChange={handleChange} options={[
                { value: 'draft', label: 'Draft' }, { value: 'published', label: 'Published' }
              ]} />
              <Checkbox id="featured" label="Featured Tool" checked={formData.featured} onChange={(e) => setFormData(prev => ({...prev, featured: e.target.checked}))} hint="Show prominently on homepage." />
              <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '1rem' }}>Save Tool</Button>
            </div>
           
            <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
              <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem' }}>Logo / Media</h3>
              <ImageUploader label="Tool Logo" value={formData.logo_image} onChange={(val) => setFormData(prev => ({...prev, logo_image: val}))} />
            </div>
          </div>

        </div>
      </form>
     
      {/* Native injection for dynamic CMS UI layout logic */}
      <style>{`
        @media (min-width: 1024px) {
          .admin-form-grid { grid-template-columns: 1fr 340px !important; }
        }
        @media (max-width: 600px) {
          .admin-responsive-cols { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default ToolCreatePage;

