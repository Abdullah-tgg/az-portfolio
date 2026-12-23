import { useEffect, useRef, useState } from 'react';
import { gsap, hasFinePointer, prefersReducedMotion } from './gsap';

const INTERACTIVE = 'a, button, [role="button"], input, textarea, select, label, [data-cursor]';

// A small dot that follows the pointer exactly, and a ring that trails it and
// grows over anything clickable. Mouse and trackpad only; the system cursor
// stays visible underneath, so nothing breaks if this fails to load.
const Cursor = () => {
    const [enabled] = useState(() => hasFinePointer() && !prefersReducedMotion());
    const dot = useRef(null);
    const ring = useRef(null);
    const label = useRef(null);

    useEffect(() => {
        if (!enabled) return;
        const dotX = gsap.quickTo(dot.current, 'x', { duration: 0.08, ease: 'power3' });
        const dotY = gsap.quickTo(dot.current, 'y', { duration: 0.08, ease: 'power3' });
        const ringX = gsap.quickTo(ring.current, 'x', { duration: 0.45, ease: 'power3' });
        const ringY = gsap.quickTo(ring.current, 'y', { duration: 0.45, ease: 'power3' });

        const move = (event) => {
            dotX(event.clientX);
            dotY(event.clientY);
            ringX(event.clientX);
            ringY(event.clientY);
            document.documentElement.classList.add('has-cursor');
        };

        const over = (event) => {
            const target = event.target.closest?.(INTERACTIVE);
            const text = target?.getAttribute('data-cursor') || '';
            ring.current.classList.toggle('is-active', Boolean(target));
            ring.current.classList.toggle('has-label', Boolean(text));
            label.current.textContent = text;
        };

        const leave = () => document.documentElement.classList.remove('has-cursor');

        window.addEventListener('pointermove', move, { passive: true });
        document.addEventListener('pointerover', over, { passive: true });
        document.documentElement.addEventListener('pointerleave', leave);
        return () => {
            window.removeEventListener('pointermove', move);
            document.removeEventListener('pointerover', over);
            document.documentElement.removeEventListener('pointerleave', leave);
            document.documentElement.classList.remove('has-cursor');
        };
    }, [enabled]);

    if (!enabled) return null;

    return (
        <div className="cursor" aria-hidden="true">
            <div className="cursor__ring" ref={ring}>
                <span className="cursor__label" ref={label} />
            </div>
            <div className="cursor__dot" ref={dot} />
        </div>
    );
};

export default Cursor;
