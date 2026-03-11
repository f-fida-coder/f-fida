import React from 'react';
import { useParams } from 'react-router-dom';
import Container from '../components/layout/Container';
import SectionTitle from '../components/ui/SectionTitle';

const StaticPage = () => {
  const { slug } = useParams();
 
  return (
 <Container className ="component-margin">
      <SectionTitle title={slug.replace('-', ' ').toUpperCase()} subtitle="System managed static page payload." />
      <div style={{ padding: '2rem', backgroundColor: 'var(--bg-surface)', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
         Content representing disclaimer, privacy, or terms text resolves seamlessly dynamically mapped via slug parameter `"{slug}"`.
      </div>
    </Container>
  );
};

export default StaticPage;

