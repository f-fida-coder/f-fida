import React from 'react';

const FormField = ({ label, hint, error, required, children, className = '' }) => {
  return (
 <div className = {`form-field ${className}` } style = {{ marginBottom: '1.5rem' }}>
      { label && (
 <label style = {{ display: 'block', fontWeight: '500', marginBottom: '0.5rem', color: 'var(--text-main)' } }>
          { label } { required && <span style={{ color: 'var(--color-accent)' }}>*</span> }
        </label>
      )}
      { children }
      { hint && !error && <small style={{ display: 'block', marginTop: '0.25rem', color: 'var(--text-muted)' }}>{hint}</small> }
      { error && <small style={{ display: 'block', marginTop: '0.25rem', color: 'var(--color-accent)', fontWeight: '500' }}>{error}</small> }
    </div>
  );
};

export default FormField;

