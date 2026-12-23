import { useEffect } from 'react';
import { gsap, hasFinePointer, prefersReducedMotion } from './gsap';

// Tilts a card in 3D toward the pointer and moves a glare highlight with it.
// The card should contain an element with class "tilt-glare" (optional).
export default function useTilt(ref, maxDegrees = 8) {
    useEffect(() => {
        const el = ref.current;
        if (!el || !hasFinePointer() || prefersReducedMotion()) return;

        gsap.set(el, { transformPerspective: 900, transformStyle: 'preserve-3d' });
        const rotateX = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3' });
        const rotateY = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3' });
        const glare = el.querySelector('.tilt-glare');

        const move = (event) => {
            const rect = el.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width;   // 0..1
            const py = (event.clientY - rect.top) / rect.height;   // 0..1
            rotateY((px - 0.5) * 2 * maxDegrees);
            rotateX((0.5 - py) * 2 * maxDegrees);
            if (glare) {
                glare.style.setProperty('--gx', `${px * 100}%`);
                glare.style.setProperty('--gy', `${py * 100}%`);
            }
        };
        const leave = () => {
            rotateX(0);
            rotateY(0);
        };

        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        return () => {
            el.removeEventListener('pointermove', move);
            el.removeEventListener('pointerleave', leave);
            gsap.killTweensOf(el);
        };
    }, [ref, maxDegrees]);
}
