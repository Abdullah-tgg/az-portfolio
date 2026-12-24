// Coordinates the intro. While the preloader runs, heavy work (the sections
// below the hero, the 3D scene) waits, so the intro animation has the main
// thread to itself and never stutters.
import { useSyncExternalStore } from 'react';

const SEEN_KEY = 'nexmax:preloaded';

// Decided once per page load: first visit this session, motion allowed, and
// not arriving on a deep link such as /#contact (that visitor wants the
// section right away, not an intro).
const decide = () => {
    try {
        if (sessionStorage.getItem(SEEN_KEY)) return false;
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
        if (window.location.hash) return false;
        return true;
    } catch {
        return false;
    }
};

let preloading = typeof window !== 'undefined' && decide();
// The hero's entrance plays as the intro panel starts to leave ("revealed"),
// heavy work starts once it has gone ("preloaded").
let revealed = !preloading;
const listeners = new Set();
const notify = () => listeners.forEach((listener) => listener());

export const shouldShowPreloader = () => preloading;

export function revealHero() {
    if (revealed) return;
    revealed = true;
    notify();
}

export function finishPreloader() {
    if (!preloading) return;
    preloading = false;
    revealed = true;
    try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode */ }
    notify();
}

const subscribe = (listener) => {
    listeners.add(listener);
    return () => listeners.delete(listener);
};

// True once the intro is over (or immediately when there is none).
export const usePreloaded = () => useSyncExternalStore(subscribe, () => !preloading);

// True once the hero may play its entrance (intro leaving, or no intro).
export const useHeroRevealed = () => useSyncExternalStore(subscribe, () => revealed);
