import React from 'react';
import FormField from './FormField';

const TextInput = ({ label, hint, error, id, ...props }) => {
  return (
 <FormField label = { label } hint = { hint } error = { error } required = { props.required } >
 <input
        id = { id }
        style = {{
          width: '100%',
          padding: '0.75rem',
          borderRadius: '4px',
          border: `1px solid ${error ? 'var(--color-accent)' : 'var(--color-border)'}`,
          backgroundColor: 'var(--bg-main)',
          color: 'var(--text-main)',
          outline: 'none',
          fontFamily: 'inherit'
 } }
        {...props }
 />
    </FormField>
  );
};

export default TextInput;

