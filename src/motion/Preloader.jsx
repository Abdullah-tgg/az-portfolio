import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from './gsap';

const SEEN_KEY = 'nexmax:preloaded';

// A short intro: the wordmark and a 0 -> 100 counter, then the panel wipes up.
// Shown once per browser session, never for reduced motion. The page renders
// underneath the whole time, so it never delays the real content loading.
const Preloader = () => {
    const [show, setShow] = useState(() => {
        try {
            return !sessionStorage.getItem(SEEN_KEY) && !prefersReducedMotion();
        } catch {
            return false;
        }
    });
    const root = useRef(null);
    const count = useRef(null);

    useGSAP(() => {
        if (!show) return;
        document.documentElement.classList.add('is-preloading');
        const state = { n: 0 };
        // Never reveal half-loaded fonts, but never wait more than 2.5s for them.
        const fontsReady = Promise.race([
            document.fonts?.ready ?? Promise.resolve(),
            new Promise((resolve) => setTimeout(resolve, 2500)),
        ]);

        const tl = gsap.timeline({
            onComplete: () => {
                try { sessionStorage.setItem(SEEN_KEY, '1'); } catch { /* private mode */ }
                document.documentElement.classList.remove('is-preloading');
                setShow(false);
            },
        });
        tl.from('.preloader__word span', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.05 })
            .to(state, {
                n: 100,
                duration: 1.1,
                ease: 'power2.inOut',
                onUpdate: () => { count.current.textContent = Math.round(state.n); },
            }, 0.1)
            .addPause('+=0', () => { fontsReady.then(() => tl.play()); })
            .to('.preloader__word span', { yPercent: -110, duration: 0.6, ease: 'expo.in', stagger: 0.03 })
            .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut' }, '-=0.25');

        return () => document.documentElement.classList.remove('is-preloading');
    }, { scope: root, dependencies: [show] });

    if (!show) return null;

    return (
        <div className="preloader" ref={root} aria-hidden="true">
            <div className="preloader__word">
                {'NEXMAX'.split('').map((letter, i) => <span key={i}>{letter}</span>)}
            </div>
            <div className="preloader__count"><span ref={count}>0</span>%</div>
        </div>
    );
};

export default Preloader;
