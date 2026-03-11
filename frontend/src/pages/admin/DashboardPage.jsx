import React from 'react';

const DashboardPage = () => {
  const stats = [
    { label: 'Total Articles', value: '1,234' },
    { label: 'Published Tools', value: '56' },
    { label: 'Active Categories', value: '12' },
    { label: 'Media Items', value: '890' }
];

  return (
 <div>
 <h1 style = {{ marginBottom: '2rem', fontSize: '2.5rem', color: 'var(--text-main)' } }> Dashboard Overview</h1 >
     
 <div style = {{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
        { stats.map((stat, i) => (
 <div key = { i } style = {{ backgroundColor: 'var(--bg-surface)', padding: '1.5rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
 <h3 style = {{ margin: '0 0 0.5rem 0', color: 'var(--text-muted)', fontSize: '1rem', fontWeight: '500' }}> { stat.label }</h3 >
 <p style = {{ margin: 0, fontSize: '2.5rem', fontWeight: '700', color: 'var(--color-primary)' }}> { stat.value }</p>
          </div>
        ))}
      </div>

 <div style = {{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '2rem' }}>
 <div style = {{ backgroundColor: 'var(--bg-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
 <h3 style = {{ marginBottom: '1rem', color: 'var(--text-main)', fontSize: '1.25rem' }}> Recent Articles</h3 >
 <p style = {{ color: 'var(--text-muted)' }}> Lists strictly recently mutated article logs dynamically resolved safely safely natively functionally securely consistently logically successfully.</p>
        </div>
 <div style = {{ backgroundColor: 'var(--bg-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
 <h3 style = {{ marginBottom: '1rem', color: 'var(--text-main)', fontSize: '1.25rem' }}> Recent Tools</h3 >
 <p style = {{ color: 'var(--text-muted)' }}> Lists natively managed tool logs optimally precisely stably effectively seamlessly effectively strictly accurately securely beautifully functionally cleanly functionally stably optimally logically fundamentally securely structurally.</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;

