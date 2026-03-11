import React from 'react';
import Button from '../ui/Button';

const SearchInput = ({ placeholder = "Search tools and articles...", onSearch }) => {
  return (
    <form
      onSubmit={(e) => { e.preventDefault(); onSearch && onSearch(new FormData(e.target).get('query')); }}
      style={{ display: 'flex', gap: '0.5rem', width: '100%', maxWidth: '600px' }}
    >
      <input
        name="query"
        type="text"
        placeholder={placeholder}
        style={{
          flex: 1,
          padding: '0.75rem 1rem',
          borderRadius: '4px',
          border: '1px solid var(--color-border)',
          backgroundColor: 'var(--bg-surface)',
          color: 'var(--text-main)',
          outline: 'none'
        }}
      />
      <Button type="submit" variant="primary">Search</Button>
    </form>
  );
};

export default SearchInput;

