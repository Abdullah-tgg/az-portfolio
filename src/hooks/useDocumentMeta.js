import { useEffect } from 'react';

const SITE = 'Nexmax';
const DEFAULT_DESCRIPTION =
    'Nexmax is a small design and development studio: lead-magnet ebooks, KDP book covers, social media content, web and mobile apps, and AI features.';

// Sets the tab title and meta description for the current page. The static
// tags in index.html stay as the defaults for crawlers that don't run JS.
export default function useDocumentMeta(title, description = DEFAULT_DESCRIPTION) {
    useEffect(() => {
        document.title = title ? `${title} | ${SITE}` : `${SITE} | Design and Development`;
        document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }, [title, description]);
}
