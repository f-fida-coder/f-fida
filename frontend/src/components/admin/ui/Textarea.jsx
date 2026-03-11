import React from 'react';
import FormField from './FormField';

const Textarea = ({ label, hint, error, id, rows = 4, ...props }) => {
  return (
 <FormField label = { label } hint = { hint } error = { error } required = { props.required } >
 <textarea
        id = { id }
        rows = { rows }
        style = {{
          width: '100%',
          padding: '0.75rem',
          borderRadius: '4px',
          border: `1px solid ${error ? 'var(--color-accent)' : 'var(--color-border)'}`,
          backgroundColor: 'var(--bg-main)',
          color: 'var(--text-main)',
          outline: 'none',
          fontFamily: 'inherit',
          resize: 'vertical'
 } }
        {...props }
 />
    </FormField>
  );
};

export default Textarea;

