import React from 'react';

const Badge = ({ children, color = 'primary' }) => {
  const colors = {
    primary: { bg: 'var(--color-primary)', text: '#fff' },
    secondary: { bg: 'var(--color-secondary)', text: '#fff' },
    accent: { bg: 'var(--color-accent)', text: '#fff' },
    highlight: { bg: 'var(--color-highlight)', text: '#fff' },
    muted: { bg: 'var(--color-border)', text: 'var(--text-muted)' },
 };

  const style = colors[color] || colors.primary;

  return (
 <span style = {{
      backgroundColor: style.bg,
      color: style.text,
      padding: '0.15rem 0.5rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      display: 'inline-block'
 } }>
      { children }
    </span>
  );
};

export default Badge;

