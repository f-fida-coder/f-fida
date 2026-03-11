import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navbar() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const location = useLocation();

    const toggleMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

    const navLinks = [
        { name: 'Articles', path: '/articles' },
        { name: 'Tools', path: '/tools' },
        { name: 'Tutorials', path: '/p/tutorials' },
        { name: 'Portfolio', path: '/p/portfolio' }
    ];

    const isActive = (path) => location.pathname.startsWith(path) && path !== '/p/tutorials' && path !== '/p/portfolio' || location.pathname === path;

    return (
        <header className="navbar">
            <div className="container navbar-container">
                <Link to="/" className="navbar-brand">f-fida</Link>

                {/* Desktop Nav */}
                <nav className="navbar-nav desktop-nav">
                    {navLinks.map(link => (
                        <Link
                            key={link.name}
                            to={link.path}
                            className={`nav-link ${isActive(link.path) ? 'active' : ''}`}
                        >
                            {link.name}
                        </Link>
                    ))}
                    <a href="https://github.com/f-fida" target="_blank" rel="noopener noreferrer" className="nav-link external-link">
                        GitHub
                    </a>
                </nav>

                {/* Mobile Toggle */}
                <button className="mobile-menu-toggle" onClick={toggleMenu} aria-label="Toggle menu">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {isMobileMenuOpen ? (
                            <path d="M18 6L6 18M6 6l12 12" />
                        ) : (
                            <>
                                <line x1="3" y1="12" x2="21" y2="12" />
                                <line x1="3" y1="6" x2="21" y2="6" />
                                <line x1="3" y1="18" x2="21" y2="18" />
                            </>
                        )}
                    </svg>
                </button>
            </div>

            {/* Mobile Nav */}
            {isMobileMenuOpen && (
                <div className="mobile-nav">
                    <div className="container">
                        {navLinks.map(link => (
                            <Link
                                key={link.name}
                                to={link.path}
                                className={`mobile-nav-link ${isActive(link.path) ? 'active' : ''}`}
                                onClick={() => setIsMobileMenuOpen(false)}
                            >
                                {link.name}
                            </Link>
                        ))}
                        <a href="https://github.com/f-fida" target="_blank" rel="noopener noreferrer" className="mobile-nav-link external-link" onClick={() => setIsMobileMenuOpen(false)}>
                            GitHub
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
}
