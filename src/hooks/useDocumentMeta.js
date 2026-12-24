import { useEffect } from 'react';

const SITE = 'Nexmax';
const DEFAULT_DESCRIPTION =
    'Nexmax | a small studio shipping polished design and software. Lead-magnet ebooks, KDP book covers and production mobile apps for iOS and Android.';

// Sets the tab title and meta description for the current page. The static
// tags in index.html stay as the defaults for crawlers that don't run JS.
export default function useDocumentMeta(title, description = DEFAULT_DESCRIPTION) {
    useEffect(() => {
        document.title = title ? `${title} | ${SITE}` : `${SITE} | Design and Mobile Development`;
        document.querySelector('meta[name="description"]')?.setAttribute('content', description);
    }, [title, description]);
}
