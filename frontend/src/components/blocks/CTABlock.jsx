import React from 'react';
import Container from '../layout/Container';
import Button from '../ui/Button';
import { Link } from 'react-router-dom';

const CTABlock = ({ title, subtitle, buttonText = "Get Started", linkTo = "/tools" }) => {
  return (
    <div style={{ backgroundColor: 'var(--color-primary)', padding: '5rem 0', textAlign: 'center' }}>
      <Container>
        <h2 style={{ fontSize: '2.5rem', color: '#fff', margin: '0 0 1rem 0' }}>{title}</h2>
        <p style={{ fontSize: '1.25rem', color: 'rgba(255, 255, 255, 0.8)', marginBottom: '2rem' }}>{subtitle}</p>
        <Link to={linkTo}>
          <Button variant="accent" style={{ padding: '0.75rem 2rem', fontSize: '1.125rem' }}>{buttonText}</Button>
        </Link>
      </Container>
    </div>
  );
};

export default CTABlock;

