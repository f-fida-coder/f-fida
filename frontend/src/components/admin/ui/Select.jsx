import React from 'react';
import FormField from './FormField';

const Select = ({ label, hint, error, id, options = [], ...props }) => {
  return (
 <FormField label = { label } hint = { hint } error = { error } required = { props.required } >
 <select
        id = { id }
        style = {{
          width: '100%',
          padding: '0.75rem',
          borderRadius: '4px',
          border: `1px solid ${error ? 'var(--color-accent)' : 'var(--color-border)'}`,
          backgroundColor: 'var(--bg-main)',
          color: 'var(--text-main)',
          outline: 'none',
          cursor: 'pointer',
          appearance: 'auto',
          fontFamily: 'inherit'
 } }
        {...props }
 >
 <option value ="" disabled>Select an option</option>
        {options.map((opt, i) => (
          <option key={i} value={opt.value}>{opt.label}</option>
        ))}
      </select>
    </FormField>
  );
};

export default Select;

