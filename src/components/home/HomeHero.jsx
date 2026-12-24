import { useEffect, useRef } from 'react';
import { gsap, useGSAP, hasFinePointer, prefersReducedMotion } from '../../motion/gsap';
import { useHeroRevealed } from '../../motion/boot';
import RevealText from '../../motion/RevealText';
import Button from '../ui/Button';
import cardA from '../../assets/images/design/exprealty-LeadMagnet.png?w=800&format=webp&quality=78';
import cardB from '../../assets/images/design/BocciaforBeginners.png?w=800&format=webp&quality=78';
import cardC from '../../assets/images/design/PlannersforBallpallayaUniversity-mockup.png?w=800&format=webp&quality=78';
import cardD from '../../assets/images/design/Setthetoneebook.png?w=800&format=webp&quality=78';
import heroScreen from '../../assets/images/apps/nsuna/n2.png?screen=iphone&w=720&format=webp&quality=82';

// Real work, floating in a loose stack. Each card drifts at its own depth when
// the pointer moves and scatters as the visitor scrolls away from the hero.
const CARDS = [
    { src: cardA, alt: 'EXP Realty lead magnet design', className: 'hero-card--a', depth: 1.2 },
    { src: cardB, alt: 'Boccia for Beginners KDP book', className: 'hero-card--b', depth: 0.7 },
    { src: cardC, alt: 'University planner designs', className: 'hero-card--c', depth: 1.6 },
    { src: cardD, alt: 'Set the Tone Kindle book', className: 'hero-card--d', depth: 0.9 },
];

const HomeHero = () => {
    const root = useRef(null);
    const entrance = useRef(null);
    const revealed = useHeroRevealed();
    const revealedRef = useRef(revealed);

    useGSAP(() => {
        if (prefersReducedMotion()) return;

        // Entrance: cards rise in one after another. Set up now (hidden under
        // the intro), played when the intro starts leaving.
        entrance.current = gsap.from('.hero-card, .hero-phone', {
            y: 120, opacity: 0, rotate: 0, duration: 1.4, ease: 'expo.out', stagger: 0.08, delay: 0.25,
            paused: !revealedRef.current,
        });

        // Scroll away: cards scatter and the copy lifts, scrubbed to the scroll bar.
        const scatter = gsap.timeline({
            scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: 0.6 },
        });
        root.current.querySelectorAll('[data-depth]').forEach((el) => {
            const d = Number(el.dataset.depth);
            scatter.to(el, { yPercent: -60 * d, xPercent: (Math.random() - 0.5) * 40 * d, rotate: `+=${(Math.random() - 0.5) * 30}` }, 0);
        });
        scatter.to('.home-hero__copy', { yPercent: -25, opacity: 0.2 }, 0);

        // Pointer parallax on desktop.
        if (hasFinePointer()) {
            const movers = [...root.current.querySelectorAll('[data-depth] > .hero-float')].map((el) => ({
                d: Number(el.parentElement.dataset.depth),
                x: gsap.quickTo(el, 'x', { duration: 1, ease: 'power3' }),
                y: gsap.quickTo(el, 'y', { duration: 1, ease: 'power3' }),
            }));
            const onMove = (event) => {
                const nx = event.clientX / window.innerWidth - 0.5;
                const ny = event.clientY / window.innerHeight - 0.5;
                movers.forEach(({ d, x, y }) => { x(nx * 40 * d); y(ny * 30 * d); });
            };
            window.addEventListener('pointermove', onMove, { passive: true });
            return () => window.removeEventListener('pointermove', onMove);
        }
    }, { scope: root });

    useEffect(() => {
        revealedRef.current = revealed;
        if (revealed) entrance.current?.play();
    }, [revealed]);

    return (
        <section className="home-hero" ref={root} id="top">
            <div className="container home-hero__inner">
                <div className="home-hero__copy">
                    <p className="eyebrow">Nexmax — design &amp; mobile studio</p>
                    <RevealText as="h1" className="home-hero__title" immediate delay={0.15}>
                        One brand, <span className="serif">two crafts,</span> zero hand&#8209;offs.
                    </RevealText>
                    <p className="home-hero__subtitle">
                        A small studio shipping polished design and software — lead-magnet ebooks,
                        KDP book covers and production mobile apps.
                    </p>
                    <div className="home-hero__actions">
                        <Button to="/#contact">Start a project</Button>
                        <Button to="/#work" variant="ghost" arrow={false}>See the work</Button>
                    </div>
                </div>

                <div className="home-hero__stage" aria-hidden="true">
                    {CARDS.map((card) => (
                        <div key={card.src} className={`hero-card ${card.className}`} data-depth={card.depth}>
                            <div className="hero-float">
                                <img src={card.src} alt="" width="800" height="600" />
                            </div>
                        </div>
                    ))}
                    <div className="hero-phone" data-depth="1.4">
                        <div className="hero-float">
                            <div className="phone-frame">
                                <img src={heroScreen} alt="" width="720" height="1580" />
                            </div>
                        </div>
                    </div>
                    <div className="home-hero__orb" />
                </div>
            </div>

            <div className="scroll-cue" aria-hidden="true">
                <span>Scroll</span>
                <i />
            </div>
        </section>
    );
};

export default HomeHero;
