import { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { whenIdle } from '../../three/idle';
import WorkMarquee from './WorkMarquee';
import Services from './Services';
import Stats from './Stats';
import RingShowcase from './RingShowcase';
import AppsShowcase from './AppsShowcase';
import Studio from './Studio';
import KineticBand from './KineticBand';
import Testimonials from './Testimonials';
import Contact from './Contact';

const SECTIONS = [WorkMarquee, Services, Stats, RingShowcase, AppsShowcase, Studio, KineticBand, Testimonials, Contact];
const BATCH = 3;

// The home page sections after the hero, loaded as one chunk (see Home.jsx)
// and mounted a few at a time in idle moments: rendering all nine in one go
// was a 60ms task that made the end of the intro stutter. The placeholder
// keeps the page tall so nothing jumps while the rest arrive.
const BelowTheFold = () => {
    // Arriving for a specific section (/#contact): render everything at once so
    // the scroll target and everything above it are in place.
    const { hash } = useLocation();
    const [count, setCount] = useState(() => (hash ? SECTIONS.length : 0));

    useEffect(() => {
        if (count >= SECTIONS.length) return;
        return whenIdle(() => setCount((n) => Math.min(n + BATCH, SECTIONS.length)), 1000);
    }, [count]);

    return (
        // reducedMotion="user": Motion skips transform animations for visitors who ask for less motion.
        <MotionConfig reducedMotion="user">
            {SECTIONS.slice(0, count).map((Section) => <Section key={Section.name} />)}
            {count < SECTIONS.length && <div style={{ minHeight: '150vh' }} aria-busy="true" />}
        </MotionConfig>
    );
};

export default BelowTheFold;
