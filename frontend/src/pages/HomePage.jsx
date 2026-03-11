import React, { useEffect, useState } from 'react';
import { toolService } from '../services/toolService';
import { articleService } from '../services/articleService';
import Container from '../components/layout/Container';
import SectionTitle from '../components/ui/SectionTitle';
import ArticleCard from '../components/articles/ArticleCard';
import ToolCard from '../components/tools/ToolCard';
import Loader from '../components/states/Loader';
import { Link } from 'react-router-dom';

const HomePage = () => {
  const [data, setData] = useState({ tools: [], articles: [], loading: true, error: null });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [toolsRes, articlesRes] = await Promise.all([
          toolService.getFeaturedTools(),
          articleService.getArticles({ limit: 3 })
        ]);
        setData({ tools: toolsRes.data || [], articles: articlesRes.data || [], loading: false, error: null });
      } catch (err) {
        setData(prev => ({ ...prev, loading: false, error: "Failed to load homepage content." }));
      }
    };
    fetchData();
  }, []);

  if (data.loading) return <Loader />;

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section" style={{ textAlign: 'center', marginBottom: '5rem', padding: '6rem 1rem', background: 'radial-gradient(circle at top, rgba(37,99,235,0.15) 0%, transparent 60%)' }}>
        <Container>
          <h1 style={{ fontSize: 'clamp(2.5rem, 5vw, 4rem)', color: 'var(--text-main)', marginBottom: '1.5rem', fontWeight: '800', lineHeight: '1.1', maxWidth: '800px', margin: '0 auto 1.5rem auto', letterSpacing: '-0.025em' }}>
            Build better software with <span style={{ background: 'linear-gradient(to right, var(--color-primary), var(--color-highlight))', WebkitBackgroundClip: 'text', backgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>f-fida</span>
          </h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            Explore curated developer tools, in-depth technical tutorials, and premium tech content designed for modern software engineering.
          </p>
          <div style={{ display: 'flex', gap: '1rem', justifyContent: 'center', flexWrap: 'wrap' }}>
            <Link to="/tools" className="btn btn-primary" style={{ minWidth: '160px' }}>Explore Tools</Link>
            <Link to="/articles" className="btn btn-secondary" style={{ minWidth: '160px' }}>Read Articles</Link>
          </div>
          <p style={{ marginTop: '3rem', fontSize: '0.85rem', color: 'var(--text-muted)', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Trusted by developers worldwide
          </p>
        </Container>
      </section>

      {/* Featured Tools Section */}
      <Container className="component-margin">
        <section style={{ marginBottom: '6rem' }}>
          <SectionTitle title="Featured Tools" subtitle="Handpicked resources to accelerate your workflow." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {data.tools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/tools" className="btn btn-secondary">View All Tools</Link>
          </div>
        </section>

        {/* Latest Articles Section */}
        <section style={{ marginBottom: '6rem' }}>
          <SectionTitle title="Latest Articles" subtitle="Insights, tutorials, and guides from industry experts." />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', gap: '2rem' }}>
            {data.articles.map(article => <ArticleCard key={article.id} article={article} />)}
          </div>
          <div style={{ textAlign: 'center', marginTop: '3rem' }}>
            <Link to="/articles" className="btn btn-secondary">Read More Articles</Link>
          </div>
        </section>

        {/* Portfolio CTA Section */}
        <section style={{ marginBottom: '6rem', backgroundColor: 'var(--bg-surface)', padding: '5rem 2rem', borderRadius: '1.5rem', border: '1px solid var(--color-border)', textAlign: 'center', boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2), 0 10px 10px -5px rgba(0, 0, 0, 0.1)' }}>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.25rem', color: 'var(--text-main)', fontWeight: '800', letterSpacing: '-0.025em' }}>Looking for professional help?</h2>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-muted)', maxWidth: '600px', margin: '0 auto 2.5rem auto' }}>
            I build high-performance web applications, complex CMS systems, and scalable digital products. Let's work together on your next big idea.
          </p>
          <Link to="/p/portfolio" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.1rem' }}>View My Portfolio</Link>
        </section>
      </Container>
    </>
  );
};

export default HomePage;
