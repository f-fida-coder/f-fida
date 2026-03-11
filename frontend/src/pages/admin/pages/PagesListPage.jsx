import React from 'react';
import { useNavigate } from 'react-router-dom';
import Button from '../../../components/ui/Button';
import DataTable from '../../../components/admin/ui/DataTable';
import StatusBadge from '../../../components/admin/ui/StatusBadge';

const PagesListPage = () => {
  const navigate = useNavigate();
  const columns = [
    { label: 'Title', key: 'title' },
    { label: 'Slug', key: 'slug' },
    { label: 'Status', key: 'status', render: (row) => <StatusBadge status={row.status} /> },
    { label: 'Actions', key: 'actions', render: (row) => (
<Button variant ="outline" onClick={() => navigate(`/admin/pages/${row.id}/edit`)}>Edit</Button>
    )}
  ];

  const fakeData = [
    { id: 1, title: 'About Us', slug: 'about-us', status: 'published' },
    { id: 2, title: 'Privacy Policy', slug: 'privacy-policy', status: 'draft' }
  ];

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h1 style={{ margin: 0 }}>Static Pages</h1>
        <Button variant="primary" onClick={() => navigate('/admin/pages/new')}>+ Add Page</Button>
      </div>
      <DataTable columns={columns} data={fakeData} />
    </div>
  );
};

export default PagesListPage;

