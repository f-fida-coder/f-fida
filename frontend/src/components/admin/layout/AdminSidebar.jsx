import React from 'react';
import { Link, useLocation } from 'react-router-dom';

const AdminSidebar = ({ isOpen }) => {
  const location = useLocation();

  const navLinks = [
    { name: 'Dashboard', path: '/admin' },
    { name: 'Articles', path: '/admin/articles' },
    { name: 'Tools', path: '/admin/tools' },
    { name: 'Categories', path: '/admin/categories' },
    { name: 'Tags', path: '/admin/tags' },
    { name: 'Pages', path: '/admin/pages' },
    { name: 'Media Library', path: '/admin/media' },
    { name: 'Settings', path: '/admin/settings' },
];

  return (
 <aside className ="admin-sidebar" style={{
      transform: isOpen ? 'translateX(0)' : 'translateX(-100%)',
      position: 'fixed',
      top: 0, left: 0, bottom: 0, zIndex: 50,
      transition: 'transform 0.3s ease',
      width: '260px'
    }}>
      <div className="admin-brand" style={{ paddingBottom: '1rem', borderBottom: '1px solid var(--color-border)' }}>
        <Link to="/admin">f-fida CMS</Link>
      </div>
      <nav className="admin-nav">
        <ul style={{ padding: 0 }}>
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path || (link.path !== '/admin' && location.pathname.startsWith(link.path));
            return (
              <li key={link.path}>
                <Link
                  to={link.path}
                  style={{
                    display: 'block',
                    padding: '0.5rem 1rem',
                    borderRadius: '4px',
                    backgroundColor: isActive ? 'var(--color-primary)' : 'transparent',
                    color: isActive ? '#fff' : 'var(--text-muted)'
                  }}
                >
                  {link.name}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
      <div style={{ position: 'absolute', bottom: '1rem', left: '1rem' }}>
        <Link to="/" target="_blank" style={{ color: 'var(--color-accent)', fontSize: '0.9rem' }}>↗ View Live Site</Link>
      </div>
    </aside>
  );
};

export default AdminSidebar;

