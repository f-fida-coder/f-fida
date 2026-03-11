import React from 'react';

const Loader = ({ message = "Loading..." }) => {
  return (
    <div style={{ padding: '3rem', textAlign: 'center', color: 'var(--color-primary)' }}>
      <div style={{
        display: 'inline-block',
        width: '40px',
        height: '40px',
        border: '3px solid rgba(37, 99, 235, 0.2)',
        borderRadius: '50%',
        borderTopColor: 'var(--color-primary)',
        animation: 'spin 1s ease-in-out infinite'
      }} />
      <style>{`
        @keyframes spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
      <p style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>{message}</p>
    </div>
  );
};

export default Loader;

