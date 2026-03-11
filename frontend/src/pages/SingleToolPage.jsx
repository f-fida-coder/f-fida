import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { toolService } from '../services/toolService';
import Container from '../components/layout/Container';
import Loader from '../components/states/Loader';
import ErrorState from '../components/states/ErrorState';
import Badge from '../components/ui/Badge';
import Button from '../components/ui/Button';

const SingleToolPage = () => {
  const { slug } = useParams();
  const [data, setData] = useState({ tool: null, loading: true, error: null });

  useEffect(() => {
    toolService.getToolBySlug(slug)
.then(res => setData({ tool: res.data, loading: false, error: null }))
.catch(err => setData({ tool: null, loading: false, error: "Tool not found." }));
  }, [slug]);

  if (data.loading) return <Loader />;
  if (data.error || !data.tool) return <Container className="component-margin"><ErrorState message={data.error || "Not found"} /></Container>;

  const { tool } = data;

  return (
    <Container className="component-margin">
      <Link to="/tools" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--text-muted)' }}>← Back to Tool Directory</Link>
     
      <div style={{ backgroundColor: 'var(--bg-surface)', padding: '3rem', borderRadius: '8px', border: '1px solid var(--color-border)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem', flexWrap: 'wrap', gap: '2rem' }}>
          <div>
            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
              <h1 style={{ fontSize: '2.5rem', color: 'var(--text-main)', margin: 0 }}>{tool.title}</h1>
              {tool.pricing_type && <Badge color={tool.pricing_type === 'free' ? 'secondary' : 'accent'}>{tool.pricing_type}</Badge>}
            </div>
            <p style={{ color: 'var(--color-primary)', fontSize: '1.25rem', margin: 0, fontWeight: '500' }}>{tool.excerpt}</p>
          </div>
         
          {tool.external_url && (
            <a href={tool.external_url} target="_blank" rel="noopener noreferrer">
              <Button variant="primary">Visit Tool Website</Button>
            </a>
          )}
        </div>

        <div style={{ color: 'var(--text-main)', fontSize: '1.125rem', lineHeight: '1.8', borderTop: '1px solid var(--color-border)', paddingTop: '2rem' }}>
          <h3 style={{color: 'var(--text-main)'}}>About this Tool</h3>
          {tool.content || "Detailed tool description placeholder. Features mapping globally placed seamlessly."}
        </div>
      </div>
    </Container>
  );
};

export default SingleToolPage;

