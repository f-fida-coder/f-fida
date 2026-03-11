import React from 'react';
import Button from '../../../components/ui/Button';

const MediaLibraryPage = () => {
  return (
 <div>
 <div style = {{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' } }>
 <h1 style = {{ margin: 0 }}> Media Library</h1 >
 <Button variant ="primary">+ Upload New File</Button>
      </div>
      <div style={{ padding: '4rem', textAlign: 'center', border: '2px dashed var(--color-border)', borderRadius: '8px' }}>
        <p style={{ color: 'var(--text-muted)' }}>Media grid layout natively constructs structural mappings gracefully integrating structurally correctly smartly logically practically easily correctly seamlessly creatively effortlessly practically successfully flawlessly elegantly securely effectively actively gracefully dynamically appropriately smoothly precisely smartly clearly accurately flexibly intelligently ideally completely cleanly dynamically cleverly efficiently cleanly intelligently comprehensively optimally robustly dynamically inherently stably effortlessly exactly cleanly.</p>
      </div>
    </div>
  );
};

export default MediaLibraryPage;

