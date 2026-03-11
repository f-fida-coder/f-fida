import React from 'react';

const StatusBadge = ({ status }) => {
  const getColors = () => {
    switch (status?.toLowerCase()) {
      case 'published':
      case 'active':
        return { bg: 'rgba(15, 118, 110, 0.15)', text: 'var(--color-secondary)' };
      case 'draft':
      case 'inactive':
        return { bg: 'rgba(156, 163, 175, 0.15)', text: 'var(--text-muted)' };
      case 'scheduled':
        return { bg: 'rgba(37, 99, 235, 0.15)', text: 'var(--color-primary)' };
      default:
        return { bg: 'rgba(156, 163, 175, 0.15)', text: 'var(--text-muted)' };
 }
 };
 
  const colors = getColors();

  return (
 <span style = {{
      backgroundColor: colors.bg,
      color: colors.text,
      padding: '0.25rem 0.75rem',
      borderRadius: '9999px',
      fontSize: '0.75rem',
      fontWeight: '600',
      textTransform: 'uppercase',
      display: 'inline-block'
 }}>
      { status || 'Unknown' }
    </span>
  );
};

export default StatusBadge;

