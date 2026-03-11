import React from 'react';
import TextInput from '../ui/TextInput';
import Textarea from '../ui/Textarea';

const SEOFields = ({ data, onChange }) => {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...data, [name]: value });
 };

  return (
 <div style = {{ padding: '1.5rem', border: '1px solid var(--color-border)', borderRadius: '8px', backgroundColor: 'var(--bg-surface)', marginTop: '2rem' } }>
 <h3 style = {{ margin: '0 0 1.5rem 0', color: 'var(--text-main)', fontSize: '1.25rem' }}> SEO Settings</h3 >
 <TextInput
        label ="Meta Title"
        name="meta_title"
        value={data.meta_title || ''}
        onChange={handleChange}
        hint="Optimal length: 50-60 characters."
      />
      <Textarea
        label="Meta Description"
        name="meta_description"
        value={data.meta_description || ''}
        onChange={handleChange}
        rows={3}
        hint="Optimal length: 150-160 characters."
      />
      <TextInput
        label="Focus Keyword (Optional)"
        name="target_keyword"
        value={data.target_keyword || ''}
        onChange={handleChange}
      />
      <TextInput
        label="Canonical URL (Optional)"
        name="canonical_url"
        value={data.canonical_url || ''}
        onChange={handleChange}
      />
    </div>
  );
};

export default SEOFields;

