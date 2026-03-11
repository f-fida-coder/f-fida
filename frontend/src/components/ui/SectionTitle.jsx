import React from 'react';

const SectionTitle = ({ title, subtitle, align = 'left' }) => {
  return (
 <div style = {{ textAlign: align, marginBottom: '2rem' } }>
 <h2 style = {{ fontSize: '2rem', fontWeight: '700', color: 'var(--text-main)', margin: '0 0 0.5rem 0' }}>
        { title }
      </h2 >
      { subtitle && (
 <p style = {{ fontSize: '1.125rem', color: 'var(--text-muted)', margin: 0 } }>
          { subtitle }
        </p>
      )}
    </div>
  );
};

export default SectionTitle;

