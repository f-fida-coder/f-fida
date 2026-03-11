import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { toolService } from '../../../services/toolService';
import DataTable from '../../../components/admin/ui/DataTable';
import StatusBadge from '../../../components/admin/ui/StatusBadge';
import Button from '../../../components/ui/Button';
import Loader from '../../../components/states/Loader';

const ToolsListPage = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    toolService.getTools()
.then(res => { setData(res.data || []); setLoading(false); })
.catch(() => setLoading(false));
 }, []);

  const columns = [
    { label: 'Tool Name', key: 'title', render: (row) => <strong>{row.title}</strong> },
    { label: 'Pricing', key: 'pricing_type', render: (row) => <span style={{ textTransform: 'capitalize' }}>{row.pricing_type}</span> },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status || 'published'} /> },
    { label: 'Actions', key: 'actions', render: (row) => (
<div style = {{ display: 'flex', gap: '0.5rem' } } >
 <Button variant ="outline" onClick={(e) => { e.stopPropagation(); navigate(`/admin/tools/${row.id}/edit`); }} style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Edit</Button>
      </div>
    ) }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ margin: 0, fontSize: '2rem' }}>Tools Database</h1>
        <Button variant="primary" onClick={() => navigate('/admin/tools/new')}>+ Add New Tool</Button>
      </div>
     
      {loading ? <Loader /> : <DataTable columns={columns} data={data} />}
    </div>
  );
};

export default ToolsListPage;

