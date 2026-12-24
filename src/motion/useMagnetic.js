import { useEffect } from 'react';
import { gsap, hasFinePointer, prefersReducedMotion } from './gsap';

// Pulls an element toward the pointer while it hovers, then springs it back.
// `strength` is the share of the pointer's offset from the centre to follow.
export default function useMagnetic(ref, strength = 0.35, enabled = true) {
    useEffect(() => {
        const el = ref.current;
        if (!enabled || !el || !hasFinePointer() || prefersReducedMotion()) return;

        const x = gsap.quickTo(el, 'x', { duration: 0.6, ease: 'power3' });
        const y = gsap.quickTo(el, 'y', { duration: 0.6, ease: 'power3' });

        const move = (event) => {
            const rect = el.getBoundingClientRect();
            x((event.clientX - (rect.left + rect.width / 2)) * strength);
            y((event.clientY - (rect.top + rect.height / 2)) * strength);
        };
        const leave = () => {
            gsap.to(el, { x: 0, y: 0, duration: 0.9, ease: 'elastic.out(1, 0.35)' });
        };

        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
            gsap.killTweensOf(el);
        };
    }, [ref, strength, enabled]);
}
