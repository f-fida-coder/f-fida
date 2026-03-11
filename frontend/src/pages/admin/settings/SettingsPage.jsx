import React, { useState } from 'react';
import TextInput from '../../../components/admin/ui/TextInput';
import Textarea from '../../../components/admin/ui/Textarea';
import Button from '../../../components/ui/Button';

const SettingsPage = () => {
  const [formData, setFormData] = useState({
    site_name: 'f-fida', site_tagline: 'Tech Resources',
    youtube_channel_url: '', portfolio_url: '',
    contact_email: '', footer_about_text: ''
 });

  const handleChange = (e) => setFormData(prev => ({ ...prev, [e.target.id]: e.target.value }));

  return (
 <div style = {{ maxWidth: '800px' } }>
 <h1 style = {{ marginBottom: '2rem' }}> Global Settings</h1 >
     
 <form style = {{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
 <div style = {{ backgroundColor: 'var(--bg-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
 <h3 style = {{ marginTop: 0, marginBottom: '1.5rem' }}> General Settings</h3 >
 <TextInput id ="site_name" label="Site Name" value={formData.site_name} onChange={handleChange} required />
          <TextInput id="site_tagline" label="Site Tagline" value={formData.site_tagline} onChange={handleChange} />
          <Textarea id="footer_about_text" label="Footer About Text" value={formData.footer_about_text} onChange={handleChange} rows={3} />
        </div>

        <div style={{ backgroundColor: 'var(--bg-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
          <h3 style={{ marginTop: 0, marginBottom: '1.5rem' }}>Social & Links</h3>
          <TextInput id="youtube_channel_url" label="YouTube Channel URL" value={formData.youtube_channel_url} onChange={handleChange} />
          <TextInput id="portfolio_url" label="Portfolio URL" value={formData.portfolio_url} onChange={handleChange} />
          <TextInput id="contact_email" label="Contact Email" value={formData.contact_email} onChange={handleChange} type="email" />
        </div>

        <Button type="submit" variant="primary" style={{ alignSelf: 'flex-start' }}>Save Settings</Button>
      </form>
    </div>
  );
};

export default SettingsPage;

