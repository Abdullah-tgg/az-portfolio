import { useRef } from 'react';
import { useLenis } from 'lenis/react';
import { gsap, useGSAP, prefersReducedMotion } from '../../motion/gsap';

const ROWS = [
    ['Lead magnets', 'KDP covers', 'Workbooks', 'Planners', 'Interactive PDFs', 'Pitch decks'],
    ['iOS apps', 'Android apps', 'React Native', 'Payments', 'Store releases', 'Brand collateral'],
];

// Two rows of big type sliding in opposite directions. Scrolling speeds them
// up (and reverses them on the way back up) and leans them into the motion.
const KineticBand = () => {
    const root = useRef(null);
    const loops = useRef([]);
    const skew = useRef(null);
    const direction = useRef(1);

    useGSAP(() => {
        if (prefersReducedMotion()) return;
        loops.current = [...root.current.querySelectorAll('.kinetic__track')].map((track, i) =>
            gsap.fromTo(track,
                { xPercent: i % 2 ? -50 : 0 },
                { xPercent: i % 2 ? 0 : -50, duration: 40, ease: 'none', repeat: -1 })
        );
        skew.current = gsap.quickTo(root.current.querySelectorAll('.kinetic__row'), 'skewX', { duration: 0.5, ease: 'power3' });
    }, { scope: root });

    useLenis(({ velocity }) => {
        if (!loops.current.length) return;
        if (velocity !== 0) direction.current = velocity > 0 ? 1 : -1;
        const speed = direction.current * (1 + Math.min(Math.abs(velocity) * 0.3, 8));
        loops.current.forEach((loop) => gsap.to(loop, { timeScale: speed, duration: 0.4, overwrite: true }));
        skew.current?.(Math.max(Math.min(-velocity * 0.4, 12), -12));
    });

    return (
        <section className="kinetic" ref={root} aria-label="What we make">
            {ROWS.map((words, r) => (
                <div className={`kinetic__row ${r % 2 ? 'kinetic__row--outline' : ''}`} key={r}>
                    <div className="kinetic__track">
                        {[...words, ...words].map((word, i) => (
                            <span key={`${word}-${i}`} aria-hidden={i >= words.length}>
                                {word}<i aria-hidden="true">✦</i>
                            </span>
                        ))}
                    </div>
                </div>
            ))}
        </section>
    );
};

export default KineticBand;
