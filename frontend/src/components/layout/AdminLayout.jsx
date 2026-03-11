import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function AdminLayout() {
    return (
        <div className="app-container admin-layout-wrapper">

            <aside className="admin-sidebar">
                <div className="admin-brand">
                    <Link to="/admin">f-fida CMS</Link>
                </div>
                <nav className="admin-nav" aria-label="Admin Navigation">
                    <ul>
                        <li><Link to="/admin">Dashboard</Link></li>
                        <li>Content</li>
                        <li>Settings</li>
                    </ul>
                </nav>
            </aside>

            <div className="admin-main">
                <header className="admin-header">
                    <div>Top Bar placeholder (Profile, Status)</div>
                </header>

                <main className="admin-content-area component-margin">
                    {/* Renders Admin/CMS views */}
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
