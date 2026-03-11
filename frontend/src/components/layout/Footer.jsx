import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="footer-container">
            <div className="container">
                <div className="footer-grid">
                    <div className="footer-brand">
                        <h3>f-fida</h3>
                        <p style={{ marginTop: '0.5rem', lineHeight: '1.6' }}>Curated tech content, tools, and resources for modern software engineering.</p>
                    </div>
                    <div className="footer-links">
                        <h4>Explore</h4>
                        <Link to="/articles">Articles</Link>
                        <Link to="/tools">Tools</Link>
                        <Link to="/p/tutorials">Tutorials</Link>
                        <Link to="/p/portfolio">Portfolio</Link>
                    </div>
                    <div className="footer-links">
                        <h4>Legal</h4>
                        <Link to="/p/privacy-policy">Privacy Policy</Link>
                        <Link to="/p/terms">Terms of Service</Link>
                        <Link to="/p/disclaimer">Disclaimer</Link>
                    </div>
                    <div className="footer-links">
                        <h4>Connect</h4>
                        <a href="https://github.com/f-fida" target="_blank" rel="noopener noreferrer">GitHub</a>
                        <a href="https://twitter.com/f_fida" target="_blank" rel="noopener noreferrer">Twitter</a>
                        <Link to="/p/contact">Contact</Link>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {currentYear} f-fida. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
