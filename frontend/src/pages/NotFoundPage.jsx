import React from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/layout/Container';
import Button from '../components/ui/Button';

const NotFoundPage = () => {
  return (
 <Container className ="component-margin">
      <div style={{ textAlign: 'center', padding: '6rem 0' }}>
        <h1 style={{ fontSize: '6rem', color: 'var(--color-primary)', margin: 0 }}>404</h1>
        <h2 style={{ fontSize: '2rem', margin: '0 0 1rem 0' }}>Page Not Found</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>The page you are looking for doesn't exist or has been moved.</p>
        <Link to="/">
          <Button variant="primary">Return Home</Button>
        </Link>
      </div>
    </Container>
  );
};

export default NotFoundPage;

