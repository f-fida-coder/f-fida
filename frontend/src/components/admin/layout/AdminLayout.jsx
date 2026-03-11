import React, { useState, useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import AdminSidebar from './AdminSidebar';
import AdminTopbar from './AdminTopbar';

const AdminLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(window.innerWidth> 768);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth <= 768) {
        setSidebarOpen(false);
 } else {
        setSidebarOpen(true);
 }
 };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
 }, []);

  return (
 <div className ="admin-layout-wrapper" style={{ display: 'flex', minHeight: '100vh', backgroundColor: 'var(--bg-main)' }}>
      <AdminSidebar isOpen={sidebarOpen} />
     
      {/* Overlay for mobile when sidebar is open */}
      {sidebarOpen && window.innerWidth <= 768 && (
        <div
          onClick={() => setSidebarOpen(false)}
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 40 }}
        />
      )}

      <main className="admin-main" style={{
        flex: 1,
        marginLeft: sidebarOpen && window.innerWidth> 768 ? '260px' : '0',
        transition: 'margin-left 0.3s ease',
        width: '100%'
      }}>
        <AdminTopbar onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
        <div className="admin-content-area" style={{ overflowX: 'auto' }}>
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;

