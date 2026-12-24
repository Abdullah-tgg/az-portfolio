import { useRef, useState } from 'react';
import { gsap, useGSAP } from './gsap';
import { finishPreloader, revealHero, shouldShowPreloader } from './boot';
import { whenIdle } from '../three/idle';

// A short intro: the wordmark and a 0 -> 100 counter, then the panel wipes up.
// Shown on every page load (see boot.js for when it's skipped). While it runs,
// the heavy parts of the page wait (boot.js), so the animation stays smooth.
const Preloader = () => {
    const [show, setShow] = useState(shouldShowPreloader);
    const root = useRef(null);
    const count = useRef(null);

    useGSAP(() => {
        if (!show) return;
        document.documentElement.classList.add('is-preloading');
        const state = { n: 0 };
        // Never reveal half-loaded fonts, but never wait more than 600ms for them.
        const fontsReady = Promise.race([
            document.fonts?.ready ?? Promise.resolve(),
            new Promise((resolve) => setTimeout(resolve, 600)),
        ]);

        const tl = gsap.timeline({
            paused: true,
            onComplete: () => {
                document.documentElement.classList.remove('is-preloading');
                finishPreloader();
                setShow(false);
            },
        });
        tl.from('.preloader__word span', { yPercent: 110, duration: 0.9, ease: 'expo.out', stagger: 0.05, force3D: true })
            .to(state, {
                n: 100,
                duration: 1.1,
                ease: 'power2.inOut',
                onUpdate: () => { count.current.textContent = Math.round(state.n); },
            }, 0.1)
            .to('.preloader__word span', { yPercent: -110, duration: 0.6, ease: 'expo.in', stagger: 0.03, force3D: true })
            .add(revealHero, '-=0.2') // the hero's entrance plays as the panel lifts
            .to(root.current, { yPercent: -100, duration: 0.9, ease: 'expo.inOut', force3D: true }, '-=0.25');

        // Start only once the page has settled: the first moments after load are
        // busy (script evaluation, fonts, hero text split), and an animation
        // started then loses its first frames and visibly jumps. Wait for the
        // fonts and an idle moment, but never more than ~1.2s in total.
        let cancelIdle = () => {};
        let frame;
        fontsReady.then(() => {
            cancelIdle = whenIdle(() => {
                frame = requestAnimationFrame(() => { frame = requestAnimationFrame(() => tl.play()); });
            }, 600);
        });

        return () => {
            cancelIdle();
            cancelAnimationFrame(frame);
            document.documentElement.classList.remove('is-preloading');
        };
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
