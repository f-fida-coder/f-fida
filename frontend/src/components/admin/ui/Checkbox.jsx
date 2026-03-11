import React from 'react';
import FormField from './FormField';

const Checkbox = ({ label, hint, error, id, checked, onChange, ...props }) => {
  return (
 <FormField hint = { hint } error = { error } >
 <label style = {{ display: 'flex', alignItems: 'center', gap: '0.5rem', cursor: 'pointer', color: 'var(--text-main)' } }>
 <input
          type ="checkbox"
          id={id}
          checked={checked}
          onChange={onChange}
          style={{ width: '1.25rem', height: '1.25rem', cursor: 'pointer' }}
          {...props}
        />
        <span style={{ fontWeight: '500' }}>{label}</span>
      </label>
    </FormField>
  );
};

export default Checkbox;

