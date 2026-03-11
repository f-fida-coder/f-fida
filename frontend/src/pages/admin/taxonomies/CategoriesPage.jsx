import React from 'react';
import Button from '../../../components/ui/Button';
import DataTable from '../../../components/admin/ui/DataTable';

const CategoriesPage = () => {
  const columns = [
    { label: 'Name', key: 'name' },
    { label: 'Slug', key: 'slug' },
    { label: 'Count', key: 'count' }
];

  return (
 <div>
 <div style = {{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' } }>
 <h1 style = {{ margin: 0 }}> Categories</h1 >
 <Button variant ="primary">+ Add Category</Button>
      </div>
      <DataTable columns={columns} data={[]} />
    </div>
  );
};

export default CategoriesPage;

