import { MotionConfig } from 'motion/react';
import WorkMarquee from './WorkMarquee';
import Services from './Services';
import Stats from './Stats';
import RingShowcase from './RingShowcase';
import AppsShowcase from './AppsShowcase';
import Studio from './Studio';
import KineticBand from './KineticBand';
import Testimonials from './Testimonials';
import Contact from './Contact';

// The home page sections after the hero, loaded as one chunk (see Home.jsx).
const BelowTheFold = () => (
    // reducedMotion="user": Motion skips transform animations for visitors who ask for less motion.
    <MotionConfig reducedMotion="user">
        <WorkMarquee />
        <Services />
        <Stats />
        <RingShowcase />
        <AppsShowcase />
        <Studio />
        <KineticBand />
        <Testimonials />
        <Contact />
    </MotionConfig>
);

export default BelowTheFold;
