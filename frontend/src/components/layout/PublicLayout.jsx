import React from 'react';
import { Outlet, Link } from 'react-router-dom';

export default function PublicLayout() {
    return (
        <div className="app-container">
            {/* Semantic shell ready for accessibility enhancements */}
            <header className="site-header">
                <div className="container">
                    <Link to="/" className="brand-logo">f-fida</Link>
                </div>
            </header>

            <main className="main-content container component-margin">
                {/* Render child route placeholder */}
                <Outlet />
            </main>

            <footer className="site-footer component-margin">
                <div className="container">
                    <p>&copy; {new Date().getFullYear()} f-fida Platform. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
}
