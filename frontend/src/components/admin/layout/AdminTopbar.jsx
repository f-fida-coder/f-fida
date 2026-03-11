import React from 'react';
import { useNavigate } from 'react-router-dom';
import { authService } from '../../../services/authService';
import Button from '../../ui/Button';

const AdminTopbar = ({ onToggleSidebar }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    authService.logout();
    navigate('/admin/login');
 };

  return (
 <header className ="admin-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--bg-surface)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button
          onClick={onToggleSidebar}
          style={{ background: 'none', border: 'none', color: 'var(--text-main)', cursor: 'pointer', display: 'flex', flexDirection: 'column', gap: '4px' }}
        >
          <span style={{ width: '20px', height: '2px', backgroundColor: 'currentColor' }}></span>
          <span style={{ width: '20px', height: '2px', backgroundColor: 'currentColor' }}></span>
          <span style={{ width: '20px', height: '2px', backgroundColor: 'currentColor' }}></span>
        </button>
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>Dashboard</h2>
      </div>
      <div>
        <Button variant="outline" onClick={handleLogout} style={{ padding: '0.25rem 0.75rem', fontSize: '0.875rem' }}>
          Logout
        </Button>
      </div>
    </header>
  );
};

export default AdminTopbar;

