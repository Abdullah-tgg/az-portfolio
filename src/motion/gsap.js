// One place to register GSAP plugins, so every component imports a ready gsap.
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);

export { gsap, ScrollTrigger, SplitText, useGSAP };

export const prefersReducedMotion = () =>
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Desktop-style pointer: a mouse or trackpad. Cursor, magnetic and tilt effects
// only run here; on touch screens they would be invisible or get in the way.
export const hasFinePointer = () =>
    window.matchMedia('(hover: hover) and (pointer: fine)').matches;
