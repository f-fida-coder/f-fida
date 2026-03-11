import React, { useEffect, useState } from 'react';
import { articleService } from '../services/articleService';
import Container from '../components/layout/Container';
import SectionTitle from '../components/ui/SectionTitle';
import ArticleCard from '../components/articles/ArticleCard';
import Loader from '../components/states/Loader';
import ErrorState from '../components/states/ErrorState';
import EmptyState from '../components/states/EmptyState';

const ArticlesPage = () => {
  const [data, setData] = useState({ articles: [], loading: true, error: null });

  useEffect(() => {
    articleService.getArticles()
.then(res => setData({ articles: res.data || [], loading: false, error: null }))
.catch(err => setData({ articles: [], loading: false, error: "Failed to load articles." }));
  }, []);

  return (
    <Container className="component-margin">
      <SectionTitle title="All Articles" subtitle="Browse our complete collection of insights." />
     
      {data.loading && <Loader />}
      {data.error && <ErrorState message={data.error} />}
      {!data.loading && !data.error && data.articles.length === 0 && <EmptyState />}
     
      {!data.loading && data.articles.length> 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {data.articles.map(article => <ArticleCard key={article.id} article={article} />)}
        </div>
      )}
    </Container>
  );
};

export default ArticlesPage;

