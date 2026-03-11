import React from 'react';

const CalloutBox = ({ title, children, type = 'info' }) => {
  const types = {
    info: { bg: 'rgba(37, 99, 235, 0.1)', border: 'var(--color-primary)' },
    warning: { bg: 'rgba(245, 158, 11, 0.1)', border: 'var(--color-accent)' },
    success: { bg: 'rgba(15, 118, 110, 0.1)', border: 'var(--color-secondary)' },
 };

  const style = types[type] || types.info;

  return (
 <div style = {{
      backgroundColor: style.bg,
      borderLeft: `4px solid ${style.border}`,
      padding: '1.5rem',
      borderRadius: '0 4px 4px 0',
      marginBottom: '2rem'
 } }>
      { title && <h4 style={{ margin: '0 0 0.5rem 0', color: style.border }}>{title}</h4> }
 <div style = {{ color: 'var(--text-main)' }}>
        { children }
      </div>
    </div>
  );
};

export default CalloutBox;

