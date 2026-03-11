import React from 'react';
import FormField from '../ui/FormField';

const ImageUploader = ({ label, hint, value, onChange }) => {
  return (
 <FormField label = { label } hint = { hint } >
 <div style = {{
        border: '2px dashed var(--color-border)',
        borderRadius: '8px',
        padding: '2rem',
        textAlign: 'center',
        backgroundColor: 'rgba(255,255,255,0.01)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem'
 } }>
        { value ? (
 <div style = {{ position: 'relative' } }>
 <img src = { value } alt ="Preview" style={{ maxWidth: '100%', maxHeight: '200px', borderRadius: '4px' }} />
            <button
              type="button"
              onClick={() => onChange(null)}
              style={{ position: 'absolute', top: '-10px', right: '-10px', background: 'var(--color-accent)', border: 'none', color: '#fff', borderRadius: '50%', width: '24px', height: '24px', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
            >
              ×
            </button>
          </div>
        ) : (
          <>
            <div style={{ color: 'var(--text-muted)' }}>Click to select media or drag image here</div>
            <button
              type="button"
              style={{ padding: '0.5rem 1rem', backgroundColor: 'var(--color-border)', border: 'none', color: 'var(--text-main)', borderRadius: '4px', cursor: 'pointer' }}
            >
              Open Media Library
            </button>
          </>
        )}
      </div>
    </FormField>
  );
};

export default ImageUploader;

