import React from 'react';

const Button = ({ children, onClick, variant = 'primary', type = 'button', disabled = false, className = '' }) => {
  const baseStyles = {
    padding: '0.5rem 1rem',
    borderRadius: '4px',
    fontWeight: '600',
    cursor: disabled ? 'not-allowed' : 'pointer',
    border: 'none',
    transition: 'background-color 0.2s',
    opacity: disabled ? 0.6 : 1,
 };

  const variants = {
    primary: { backgroundColor: 'var(--color-primary)', color: '#fff' },
    accent: { backgroundColor: 'var(--color-accent)', color: '#fff' },
    outline: { backgroundColor: 'transparent', color: 'var(--color-primary)', border: '1px solid var(--color-primary)' },
 };

  return (
 <button
      type = { type }
      onClick = { onClick }
      disabled = { disabled }
      className = {`btn btn-${variant} ${className}` }
      style = {{ ...baseStyles, ...variants[variant] }}
 >
      { children }
    </button>
  );
};

export default Button;

