import React from 'react';
import { Link } from 'react-router-dom';

const ArticleCard = ({ article }) => {
  const imageUrl = article.image || article.featuredImage;
  return (
    <article className="premium-card" style={{ height: '100%' }}>
      {imageUrl ? (
        <div style={{ position: 'relative', width: '100%', paddingTop: '56.25%', overflow: 'hidden' }}>
          <img
            src={imageUrl}
            alt={article.title}
            style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', objectFit: 'cover' }}
          />
        </div>
      ) : (
        <div style={{ width: '100%', paddingTop: '56.25%', backgroundColor: 'rgba(37,99,235,0.05)' }} />
      )}
      <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', flex: 1 }}>
        <h3 style={{ margin: '0 0 0.75rem 0', fontSize: '1.25rem', lineHeight: '1.4' }}>
          <Link to={`/articles/${article.slug}`} style={{ color: 'var(--text-main)' }}>
            {article.title}
          </Link>
        </h3>
        <p className="line-clamp-2" style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1 }}>
          {article.excerpt || "No excerpt available."}
        </p>
        <Link to={`/articles/${article.slug}`} style={{ fontWeight: '600', color: 'var(--color-primary)', display: 'inline-flex', alignItems: 'center', gap: '4px', marginTop: 'auto' }}>
          Read Article <span aria-hidden="true">&rarr;</span>
        </Link>
      </div>
    </article>
  );
};

export default ArticleCard;
