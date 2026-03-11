import React from 'react';
import { useParams } from 'react-router-dom';
import Container from '../components/layout/Container';
import SectionTitle from '../components/ui/SectionTitle';
import EmptyState from '../components/states/EmptyState';

const CategoryPage = () => {
  const { slug } = useParams();
  return (
 <Container className ="component-margin">
      <SectionTitle title={`Category: ${slug}`} subtitle="Browsing category context specific outputs." />
      <EmptyState title="No items found" description="There are no items currently assigned to this logical category cluster." />
    </Container>
  );
};

export default CategoryPage;

