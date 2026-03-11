import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import TextInput from '../../../components/admin/ui/TextInput';
import Textarea from '../../../components/admin/ui/Textarea';
import Select from '../../../components/admin/ui/Select';
import SEOFields from '../../../components/admin/shared/SEOFields';
import Button from '../../../components/ui/Button';

const PageEditPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: '', slug: '', content: '', status: 'draft',
    meta_title: '', meta_description: '', target_keyword: '', canonical_url: ''
 });

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));

  return (
 <div style = {{ maxWidth: '900px', margin: '0 auto' } }>
 <div style = {{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
 <h1 style = {{ margin: 0 }}> Edit Static Page</h1 >
 <Button variant ="outline" onClick={() => navigate('/admin/pages')}>Cancel</Button>
      </div>

      <form onSubmit={(e) => { e.preventDefault(); navigate('/admin/pages'); }} style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr)', gap: '2rem' }} className="admin-form-grid">
         
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', backgroundColor: 'var(--bg-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
            <TextInput id="title" label="Page Title" value={formData.title} onChange={handleChange} required />
            <TextInput id="slug" label="URL Slug" value={formData.slug} onChange={handleChange} />
            <Textarea id="content" label="Page Content" value={formData.content} onChange={handleChange} rows={12} required />
            <SEOFields data={formData} onChange={(d) => setFormData(prev => ({...prev, ...d}))} />
          </div>

          <div style={{ backgroundColor: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--color-border)', height: 'fit-content' }}>
            <h3 style={{ marginTop: 0, marginBottom: '1rem', fontSize: '1.125rem' }}>Publishing</h3>
            <Select id="status" label="Status" value={formData.status} onChange={handleChange} options={[
              { value: 'draft', label: 'Draft' }, { value: 'published', label: 'Published' }
            ]} />
            <Button type="submit" variant="primary" style={{ width: '100%', marginTop: '1rem' }}>Save Page</Button>
          </div>

        </div>
      </form>
    </div>
  );
};

export default PageEditPage;

