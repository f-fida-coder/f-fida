import React from 'react';

const EmptyState = ({ title = "No Results Found", description = "Try adjusting your filters or search query." }) => {
  return (
    <div style={{ padding: '4rem 1rem', textAlign: 'center', border: '1px dashed var(--color-border)', borderRadius: '8px' }}>
      <h3 style={{ color: 'var(--text-main)', marginBottom: '0.5rem', fontSize: '1.25rem' }}>{title}</h3>
      <p style={{ color: 'var(--text-muted)', margin: 0 }}>{description}</p>
    </div>
  );
};

export default EmptyState;

