export const dummyArticles = [
    {
        id: '1',
        slug: 'understanding-modern-web-architecture',
        title: 'Understanding Modern Web Architecture in 2026',
        excerpt: 'A deep dive into how web applications are built today, from serverless functions to edge computing and micro-frontends.',
        featuredImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
        publishedAt: new Date().toISOString(),
        author: { name: 'Fida' },
        tags: [{ name: 'Architecture' }, { name: 'Web' }]
    },
    {
        id: '2',
        slug: 'mastering-css-best-practices',
        title: 'Mastering CSS Architecture: Best Practices',
        excerpt: 'Learn how to organize your CSS for large-scale applications without relying on heavy frameworks.',
        featuredImage: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?auto=format&fit=crop&q=80&w=800',
        publishedAt: new Date(Date.now() - 86400000).toISOString(),
        author: { name: 'Fida' },
        tags: [{ name: 'CSS' }, { name: 'Design' }]
    },
    {
        id: '3',
        slug: 'the-future-of-ai-in-software-development',
        title: 'The Future of AI in Software Development',
        excerpt: 'How artificial intelligence is reshaping the way developers write, test, and deploy code.',
        featuredImage: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?auto=format&fit=crop&q=80&w=800',
        publishedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        author: { name: 'Fida' },
        tags: [{ name: 'AI' }, { name: 'Future' }]
    },
    {
        id: '4',
        slug: 'optimizing-react-performance',
        title: 'Optimizing React Performance in Large Apps',
        excerpt: 'Practical tips and techniques for finding and fixing performance bottlenecks in your React applications.',
        featuredImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?auto=format&fit=crop&q=80&w=800',
        publishedAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        author: { name: 'Fida' },
        tags: [{ name: 'React' }, { name: 'Performance' }]
    }
];

export const dummyTools = [
    {
        id: '1',
        slug: 'css-gradient-generator',
        name: 'CSS Gradient Generator',
        shortDescription: 'Create beautiful, complex CSS gradients visually and copy the code instantly.',
        iconUrl: 'https://images.unsplash.com/photo-1557683316-973673baf926?auto=format&fit=crop&q=80&w=150',
        url: 'https://example.com/gradient',
        pricingType: 'Free'
    },
    {
        id: '2',
        slug: 'seo-meta-tag-tester',
        name: 'SEO Meta Tag Tester',
        shortDescription: 'Preview how your website will look on Google, Twitter, and Facebook search results.',
        iconUrl: 'https://images.unsplash.com/photo-1432888498266-38ffec3eaf0a?auto=format&fit=crop&q=80&w=150',
        url: 'https://example.com/seo',
        pricingType: 'Free'
    },
    {
        id: '3',
        slug: 'regex-builder',
        name: 'Visual Regex Builder',
        shortDescription: 'Build and test complex regular expressions visually without remembering exact syntax.',
        iconUrl: 'https://images.unsplash.com/photo-1555949963-aa79dcee981c?auto=format&fit=crop&q=80&w=150',
        url: 'https://example.com/regex',
        pricingType: 'Freemium'
    },
    {
        id: '4',
        slug: 'api-response-mocker',
        name: 'API Response Mocker',
        shortDescription: 'Quickly mock REST APIs for your frontend development when the backend is down.',
        iconUrl: 'https://images.unsplash.com/photo-1623282033815-40b05d96c903?auto=format&fit=crop&q=80&w=150',
        url: 'https://example.com/mock',
        pricingType: 'Paid'
    }
];
