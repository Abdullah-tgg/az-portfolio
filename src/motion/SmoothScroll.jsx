import { useEffect, useRef } from 'react';
import { ReactLenis, useLenis } from 'lenis/react';
import { useLocation } from 'react-router-dom';
import { gsap, ScrollTrigger } from './gsap';

const HEADER_OFFSET = -90;

// Lenis smooth scrolling, driven by GSAP's ticker so ScrollTrigger animations
// and the scroll position update in the same frame. Lenis turns smoothing off
// by itself for people who prefer reduced motion.
const SmoothScroll = ({ children }) => {
    const lenisRef = useRef(null);

    useEffect(() => {
        const update = (time) => lenisRef.current?.lenis?.raf(time * 1000);
        gsap.ticker.add(update);
        gsap.ticker.lagSmoothing(0);
        return () => gsap.ticker.remove(update);
    }, []);

    return (
        <ReactLenis root ref={lenisRef} options={{ autoRaf: false, lerp: 0.1, wheelMultiplier: 1 }}>
            <ScrollSync />
            {children}
        </ReactLenis>
    );
};

// Keeps ScrollTrigger in step with Lenis, and handles route changes:
// new page -> top of page, "/#contact" -> scroll to that section.
const ScrollSync = () => {
    const lenis = useLenis(ScrollTrigger.update);
    const { pathname, hash } = useLocation();

    useEffect(() => {
        if (!lenis) return;
        if (!hash) {
            lenis.scrollTo(0, { immediate: true, force: true });
            return;
        }
        // The target may live in a lazily loaded page: retry for a moment.
        let tries = 0;
        let frame;
        let realign;
        let stopRealign;
        const seek = () => {
            const target = document.getElementById(decodeURIComponent(hash.slice(1)));
            if (target) {
                // Lenis still holds the previous page's height (it re-measures
                // asynchronously), which would clamp the scroll; re-measure first.
                lenis.resize();
                frame = requestAnimationFrame(() =>
                    lenis.scrollTo(target, { offset: HEADER_OFFSET, duration: 1.2, force: true }));
                // Content above may still change height for a moment (sections
                // mounting, the 3D ring taking over); follow the target if it moves.
                realign = new ResizeObserver(() => {
                    lenis.resize();
                    lenis.scrollTo(target, { offset: HEADER_OFFSET, duration: 0.6, force: true });
                });
                realign.observe(document.body);
                stopRealign = setTimeout(() => realign.disconnect(), 2500);
            } else if (tries++ < 180) {
                frame = requestAnimationFrame(seek);
            }
        };
        seek();
        return () => {
            cancelAnimationFrame(frame);
            realign?.disconnect();
            clearTimeout(stopRealign);
        };
    }, [lenis, pathname, hash]);

    // Page height changes as images and lazy routes load; keep every
    // ScrollTrigger start/end in sync with the real layout.
    useEffect(() => {
        let timer;
        const observer = new ResizeObserver(() => {
            clearTimeout(timer);
            timer = setTimeout(() => ScrollTrigger.refresh(), 150);
        });
        observer.observe(document.body);
        return () => {
            clearTimeout(timer);
            observer.disconnect();
        };
    }, []);

    return null;
};

export default SmoothScroll;
