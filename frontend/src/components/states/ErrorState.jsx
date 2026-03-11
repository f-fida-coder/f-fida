import React from 'react';
import Button from '../ui/Button';

const ErrorState = ({ message = "Something went wrong.", onRetry }) => {
  return (
    <div style={{ padding: '3rem 1rem', textAlign: 'center', backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
      <h3 style={{ color: 'var(--color-accent)', marginBottom: '1rem' }}>Error</h3>
      <p style={{ color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{message}</p>
      {onRetry && <Button onClick={onRetry} variant="outline">Try Again</Button>}
    </div>
  );
};

export default ErrorState;

