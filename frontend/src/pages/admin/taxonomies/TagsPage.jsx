import React from 'react';
import Button from '../../../components/ui/Button';
import DataTable from '../../../components/admin/ui/DataTable';

const TagsPage = () => {
  const columns = [
    { label: 'Name', key: 'name' },
    { label: 'Slug', key: 'slug' }
];

  return (
 <div>
 <div style = {{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' } }>
 <h1 style = {{ margin: 0 }}> Tags</h1 >
 <Button variant ="primary">+ Add Tag</Button>
      </div>
      <DataTable columns={columns} data={[]} />
    </div>
  );
};

export default TagsPage;

