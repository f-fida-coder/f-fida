import React from 'react';
import Button from '../../ui/Button';

const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }) => {
  if (!isOpen) return null;

  return (
 <div style = {{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.6)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 100 } }>
 <div style = {{ width: '100%', maxWidth: '400px', backgroundColor: 'var(--bg-surface)', padding: '2rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
 <h3 style = {{ marginTop: 0, marginBottom: '1rem', color: 'var(--text-main)' }}> { title }</h3 >
 <p style = {{ color: 'var(--text-muted)', marginBottom: '2rem' }}> { message }</p>
 <div style = {{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
 <Button variant ="outline" onClick={onCancel}>Cancel</Button>
          <Button variant="accent" onClick={onConfirm}>Confirm</Button>
        </div>
      </div>
    </div>
  );
};

export default ConfirmModal;

