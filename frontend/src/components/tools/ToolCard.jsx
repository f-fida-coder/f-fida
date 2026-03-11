import React from 'react';
import { Link } from 'react-router-dom';

const ToolCard = ({ tool }) => {
  const title = tool.title || tool.name;
  const description = tool.excerpt || tool.shortDescription || tool.description || "No description available.";
  const icon = tool.iconUrl || tool.image;

  return (
    <div className="premium-card" style={{ padding: '1.5rem', height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
          {icon ? (
            <img src={icon} alt={`${title} icon`} style={{ width: '48px', height: '48px', borderRadius: '12px', objectFit: 'cover' }} />
          ) : (
            <div style={{ width: '48px', height: '48px', borderRadius: '12px', backgroundColor: 'rgba(15, 118, 110, 0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold', color: 'var(--color-secondary)' }}>
              {title.charAt(0)}
            </div>
          )}
          <h3 style={{ margin: 0, fontSize: '1.25rem', lineHeight: '1.3' }}>
            <Link to={`/tools/${tool.slug}`} style={{ color: 'var(--text-main)' }}>
              {title}
            </Link>
          </h3>
        </div>
        {tool.pricingType && (
          <span className={`badge ${tool.pricingType.toLowerCase() === 'free' ? 'badge-alt' : ''}`}>
            {tool.pricingType}
          </span>
        )}
      </div>
      <p className="line-clamp-2" style={{ color: 'var(--text-muted)', fontSize: '0.95rem', marginBottom: '1.5rem', flex: 1 }}>
        {description}
      </p>

      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginTop: 'auto' }}>
        <Link to={`/tools/${tool.slug}`} style={{ fontSize: '0.95rem', fontWeight: '600', color: 'var(--color-primary)' }}>
          View Details
        </Link>
        {(tool.external_url || tool.url) && (
          <a href={tool.external_url || tool.url} target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: '500' }}>
            Visit Site ↗
          </a>
        )}
      </div>
    </div>
  );
};

export default ToolCard;
