import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLenis } from 'lenis/react';
import { AnimatePresence, motion } from 'motion/react';
import { FaArrowRight } from 'react-icons/fa6';
import SectionHeading from '../ui/SectionHeading';
import { APP_SHOWCASE } from '../../assets/data/appShowcase.js';

const COUNT = APP_SHOWCASE.length;
const SCROLL_PER_APP_VH = 75; // how much scrolling each app gets while pinned
// The 3D phone swaps screens halfway through its turn, at 83% of an app's
// stretch (see AppPhone.jsx); switching the text at the same point keeps them in step.
const SWAP_AT = 0.83;

// "App development": a tall section whose inner frame sticks to the screen
// while the visitor scrolls through the apps. With 3D, the phone on the right
// is drawn by src/three/AppPhone.jsx over `.apps-showcase__stage`; without it,
// the CSS phone inside the stage cross-fades between the screens.
const AppsShowcase = () => {
    const section = useRef(null);
    const [active, setActive] = useState(0);

    const lenis = useLenis();

    // Which app the scroll position is on. Lenis scrolls the window itself, so
    // native scroll events cover both smooth and plain scrolling.
    useEffect(() => {
        const update = () => {
            const el = section.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const progress = Math.min(Math.max(-rect.top / Math.max(rect.height - window.innerHeight, 1), 0), 0.9999);
            const index = Math.min(Math.floor(progress * COUNT + (1 - SWAP_AT)), COUNT - 1);
            setActive((current) => (current === index ? current : index));
        };
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, []);

    // Jump to an app: scroll to the middle of its stretch of the section.
    const goTo = (index) => {
        const el = section.current;
        const scrollable = el.offsetHeight - window.innerHeight;
        const y = el.getBoundingClientRect().top + window.scrollY + scrollable * ((index + 0.35) / COUNT);
        if (lenis) lenis.scrollTo(y, { duration: 1.2 });
        else window.scrollTo({ top: y });
    };

    const app = APP_SHOWCASE[active];

    return (
        <section className="apps-showcase-wrap" id="apps">
            <div className="container">
                <SectionHeading
                    index="04"
                    eyebrow="App development"
                    title={<>Apps people keep on their <span className="serif">home screen.</span></>}
                    intro="Production iOS and Android apps, built end to end — scroll through a few we've shipped."
                />
            </div>

            <div className="apps-showcase" ref={section} style={{ height: `calc(${COUNT * SCROLL_PER_APP_VH}vh + 100svh)` }}>
                <div className="apps-showcase__sticky">
                    <div className="container apps-showcase__inner">
                        <div className="apps-showcase__copy">
                            <ol className="apps-showcase__index" aria-label="Apps">
                                {APP_SHOWCASE.map((item, i) => (
                                    <li key={item.id}>
                                        <button
                                            type="button"
                                            className={i === active ? 'is-active' : ''}
                                            aria-current={i === active}
                                            onClick={() => goTo(i)}
                                        >
                                            {item.title}
                                        </button>
                                    </li>
                                ))}
                            </ol>

                            <AnimatePresence mode="wait">
                                <motion.div
                                    key={app.id}
                                    className="apps-showcase__panel"
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                                >
                                    <p className="apps-showcase__count">
                                        {String(active + 1).padStart(2, '0')} / {String(COUNT).padStart(2, '0')}
                                        <span className={`badge ${app.live ? 'badge--live' : ''}`}>{app.live ? 'Live' : 'Built'}</span>
                                    </p>
                                    <h3 className="apps-showcase__title">{app.title}</h3>
                                    <p className="apps-showcase__tagline">{app.tagline}</p>
                                    <p className="apps-showcase__text">{app.description}</p>
                                    <ul className="tags">
                                        {app.stack?.map((tech) => <li key={tech}>{tech}</li>)}
                                    </ul>
                                    <Link to={`/mobile-apps/${app.id}`} className="apps-showcase__link">
                                        View case study <FaArrowRight aria-hidden="true" />
                                    </Link>
                                </motion.div>
                            </AnimatePresence>
                        </div>

                        <div className="apps-showcase__stage">
                            {/* Shown when the 3D phone isn't running. */}
                            <div className="apps-showcase__fallback phone-frame">
                                {APP_SHOWCASE.map((item, i) => (
                                    <img
                                        key={item.id}
                                        src={item.screenUrl}
                                        alt={i === active ? `${item.title} app screen` : ''}
                                        className={i === active ? 'is-active' : ''}
                                        loading="lazy"
                                    />
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="apps-showcase__progress" aria-hidden="true">
                        <span style={{ transform: `scaleX(${(active + 1) / COUNT})` }} />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default AppsShowcase;
