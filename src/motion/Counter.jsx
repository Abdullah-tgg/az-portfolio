import { useRef } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from './gsap';

// Counts up from 0 to `value` the first time it scrolls into view.
const Counter = ({ value, suffix = '', duration = 2 }) => {
    const ref = useRef(null);

    useGSAP(() => {
        if (prefersReducedMotion()) return;
        const state = { n: 0 };
        gsap.to(state, {
            n: value,
            duration,
            ease: 'power2.out',
            snap: { n: 1 },
            scrollTrigger: { trigger: ref.current, start: 'top 90%', once: true },
            onUpdate: () => {
                ref.current.textContent = `${state.n}${suffix}`;
            },
        });
    }, { scope: ref });

    // Rendered with the final number so it is correct without JS or motion.
    return <span ref={ref} className="counter">{`${value}${suffix}`}</span>;
};

export default Counter;
