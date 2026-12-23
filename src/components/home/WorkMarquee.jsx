import { useRef } from 'react';
import { useLenis } from 'lenis/react';
import { gsap, useGSAP, prefersReducedMotion } from '../../motion/gsap';
import { imagesInFolder } from '../../assets/imageMap.js';
import SectionHeading from '../ui/SectionHeading';

// Every image dropped into `assets/images/recents` shows up here automatically.
const recents = imagesInFolder('recents', 'small');
const half = Math.ceil(recents.length / 2);
const ROWS = [recents.slice(0, half), recents.slice(half)];

const WorkMarquee = () => {
    const root = useRef(null);
    const loops = useRef([]);
    const direction = useRef(1);

    useGSAP(() => {
        if (prefersReducedMotion()) return;
        // Each track holds its images twice; sliding it by half its width loops seamlessly.
        loops.current = [...root.current.querySelectorAll('.marquee__track')].map((track, i) =>
            gsap.fromTo(track,
                { xPercent: i % 2 ? -50 : 0 },
                { xPercent: i % 2 ? 0 : -50, duration: 60, ease: 'none', repeat: -1 })
        );
    }, { scope: root });

    // Scrolling speeds the rows up, and scrolling back up reverses them.
    useLenis(({ velocity }) => {
        if (!loops.current.length) return;
        if (velocity !== 0) direction.current = velocity > 0 ? 1 : -1;
        const speed = direction.current * (1 + Math.min(Math.abs(velocity) * 0.25, 6));
        loops.current.forEach((loop) => gsap.to(loop, { timeScale: speed, duration: 0.4, overwrite: true }));
    });

    if (recents.length === 0) return null;

    return (
        <section className="work-marquee" id="work" ref={root}>
            <div className="container">
                <SectionHeading index="01" eyebrow="Recent work" title={<>Pages that sell, <span className="serif">screens that ship.</span></>} />
            </div>
            <div className="marquee">
                {ROWS.map((row, r) => (
                    <div className="marquee__row" key={r}>
                        <div className="marquee__track">
                            {[...row, ...row].map((image, i) => (
                                <figure className="marquee__item" key={`${image.path}-${i}`} aria-hidden={i >= row.length}>
                                    <img src={image.url} alt={i < row.length ? 'Recent Nexmax design project' : ''} loading="lazy" width="480" height="640" />
                                </figure>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default WorkMarquee;
