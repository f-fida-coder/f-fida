import { useEffect } from 'react';
import { siteName, defaultTitle, defaultDescription } from '../constants/site';

/**
 * Minimal SEO helper foundation.
 * Ensures the title tag and meta descriptions are properly managed via pure JS,
 * preparing for more advanced JSON-LD integration in future steps.
 */
export default function SEOMeta({ title, description }) {
    useEffect(() => {
        // Determine dynamic title vs default title from site config
        const finalTitle = title ? `${title} | ${siteName}` : defaultTitle;
        document.title = finalTitle;

        // Inject or update description tag dynamically
        const finalDescription = description || defaultDescription;
        let metaDesc = document.querySelector('meta[name="description"]');

        if (metaDesc) {
            metaDesc.setAttribute('content', finalDescription);
        } else {
            metaDesc = document.createElement('meta');
            metaDesc.name = 'description';
            metaDesc.content = finalDescription;
            document.head.appendChild(metaDesc);
        }
    }, [title, description]);

    return null;
}
