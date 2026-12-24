import { useEffect, useRef } from 'react';
import { useLenis } from 'lenis/react';
import { gsap } from './gsap';

// Drives the timeScale of looping GSAP tweens (marquees) from scroll velocity:
// faster while scrolling, reversed when scrolling up, easing back to normal.
// One ticker callback lerps toward the target (creating a tween per scroll
// event was measurable work), and the loops pause while their section is off
// screen. `onVelocity` gets the smoothed velocity each frame (e.g. for skew).
export default function useScrollSpeedLoops(rootRef, loopsRef, { gain = 0.25, max = 6, onVelocity } = {}) {
    const input = useRef({ direction: 1, velocity: 0 });
    const options = useRef({ gain, max, onVelocity });
    useEffect(() => { options.current = { gain, max, onVelocity }; });

    useLenis(({ velocity }) => {
        if (velocity !== 0) input.current.direction = velocity > 0 ? 1 : -1;
        input.current.velocity = velocity;
    });

    useEffect(() => {
        let current = 1;
        let smoothVelocity = 0;
        let visible = true;
        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
        }, { rootMargin: '100px' });
        if (rootRef.current) observer.observe(rootRef.current);

        const tick = () => {
            const loops = loopsRef.current;
            if (!loops.length) return;
            // Off screen: keep the loops paused (they may be created after the
            // observer's first report, so this is checked every frame).
            if (!visible) {
                loops.forEach((loop) => { if (!loop.paused()) loop.pause(); });
                return;
            }
            loops.forEach((loop) => { if (loop.paused()) loop.resume(); });
            const { gain: g, max: m, onVelocity: report } = options.current;
            const scroll = input.current;
            const goal = scroll.direction * (1 + Math.min(Math.abs(scroll.velocity) * g, m));
            current += (goal - current) * 0.12;
            smoothVelocity += (scroll.velocity - smoothVelocity) * 0.15;
            scroll.velocity *= 0.9; // decays when scrolling stops
            loops.forEach((loop) => loop.timeScale(current));
            report?.(smoothVelocity);
        };
        gsap.ticker.add(tick);
        return () => {
            gsap.ticker.remove(tick);
            observer.disconnect();
        };
    }, [rootRef, loopsRef]);
}
