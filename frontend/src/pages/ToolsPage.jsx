import React, { useEffect, useState } from 'react';
import { toolService } from '../services/toolService';
import Container from '../components/layout/Container';
import SectionTitle from '../components/ui/SectionTitle';
import ToolCard from '../components/tools/ToolCard';
import Loader from '../components/states/Loader';
import ErrorState from '../components/states/ErrorState';
import EmptyState from '../components/states/EmptyState';

const ToolsPage = () => {
  const [data, setData] = useState({ tools: [], loading: true, error: null });

  useEffect(() => {
    toolService.getTools()
.then(res => setData({ tools: res.data || [], loading: false, error: null }))
.catch(err => setData({ tools: [], loading: false, error: "Failed to load tools directory." }));
  }, []);

  return (
    <Container className="component-margin">
      <SectionTitle title="Tools & Resources" subtitle="Discover powerful tech tools and platforms." />
     
      {data.loading && <Loader />}
      {data.error && <ErrorState message={data.error} />}
      {!data.loading && !data.error && data.tools.length === 0 && <EmptyState />}
     
      {!data.loading && data.tools.length> 0 && (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {data.tools.map(tool => <ToolCard key={tool.id} tool={tool} />)}
        </div>
      )}
    </Container>
  );
};

export default ToolsPage;

