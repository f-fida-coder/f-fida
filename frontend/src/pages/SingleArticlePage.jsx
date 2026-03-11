import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { articleService } from '../services/articleService';
import Container from '../components/layout/Container';
import Loader from '../components/states/Loader';
import ErrorState from '../components/states/ErrorState';
import Badge from '../components/ui/Badge';

const SingleArticlePage = () => {
  const { slug } = useParams();
  const [data, setData] = useState({ article: null, loading: true, error: null });

  useEffect(() => {
    articleService.getArticleBySlug(slug)
.then(res => setData({ article: res.data, loading: false, error: null }))
.catch(err => setData({ article: null, loading: false, error: "Article not found." }));
  }, [slug]);

  if (data.loading) return <Loader />;
  if (data.error || !data.article) return <Container className="component-margin"><ErrorState message={data.error || "Not found"} /></Container>;

  const { article } = data;

  return (
    <Container className="component-margin">
      <Link to="/articles" style={{ display: 'inline-block', marginBottom: '2rem', color: 'var(--text-muted)' }}>← Back to Articles</Link>
     
      <article style={{ maxWidth: '800px', margin: '0 auto' }}>
        <header style={{ marginBottom: '2rem' }}>
          {article.category_id && <Badge color="secondary" className="mb-2">Category {article.category_id}</Badge>}
          <h1 style={{ fontSize: '3rem', color: 'var(--text-main)', margin: '1rem 0' }}>{article.title}</h1>
          <p style={{ color: 'var(--color-primary)', fontSize: '1.25rem', fontWeight: '500' }}>{article.excerpt}</p>
        </header>
       
        {article.youtube_url && (
          <div style={{ marginBottom: '2rem', padding: '1rem', backgroundColor: 'var(--bg-surface)', border: '1px solid var(--color-border)', borderRadius: '8px' }}>
            <strong>Video Tutorial Placeholder:</strong> <a href={article.youtube_url}>{article.youtube_url}</a>
          </div>
        )}

        <div style={{ color: 'var(--text-main)', fontSize: '1.125rem', lineHeight: '1.8' }}>
          {article.content || "Placeholder article content body. Detailed CMS structure goes here natively."}
        </div>
      </article>
    </Container>
  );
};

export default SingleArticlePage;

