import { useEffect } from 'react';

// Watches every element with `.reveal` (and not yet `.is-visible`) and adds
// `.is-visible` the first time it scrolls into view. Pair with the CSS in
// src/styles/base.css that animates `.reveal` -> `.reveal.is-visible`.
//
// Mount once at the App root. A MutationObserver also picks up `.reveal`
// nodes rendered later (lazy-loaded routes, data fetched after mount), which
// a one-off query on route change would miss and leave invisible.
export default function useReveal() {
    useEffect(() => {
        if (!('IntersectionObserver' in window)) {
            // Fallback: just show everything immediately.
            document.querySelectorAll('.reveal').forEach((el) => el.classList.add('is-visible'));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
        );

        const observeWithin = (root) => {
            if (root.matches?.('.reveal:not(.is-visible)')) observer.observe(root);
            root.querySelectorAll?.('.reveal:not(.is-visible)').forEach((el) => observer.observe(el));
        };

        observeWithin(document.body);

        const mutations = new MutationObserver((records) => {
            records.forEach((record) => record.addedNodes.forEach((node) => {
                if (node.nodeType === Node.ELEMENT_NODE) observeWithin(node);
            }));
        });
        mutations.observe(document.body, { childList: true, subtree: true });

        return () => {
            mutations.disconnect();
            observer.disconnect();
        };
    }, []);
}
