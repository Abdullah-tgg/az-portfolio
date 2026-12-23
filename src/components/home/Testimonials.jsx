import { useEffect, useRef } from 'react';
import { FaArrowLeft, FaArrowRight, FaQuoteLeft } from 'react-icons/fa6';
import SectionHeading from '../ui/SectionHeading';
import testimonials from '../../assets/data/testimonials.json';

// A horizontally scrolling row of full-length reviews: swipe on touch, drag
// with the mouse, or use the arrow buttons. It snaps card by card, and a bar
// underneath shows how far along the row you are.
const Testimonials = () => {
    const track = useRef(null);
    const bar = useRef(null);
    const drag = useRef(null);

    useEffect(() => {
        const el = track.current;
        const update = () => {
            const max = el.scrollWidth - el.clientWidth;
            bar.current?.style.setProperty('--progress', max > 0 ? el.scrollLeft / max : 0);
        };
        update();
        el.addEventListener('scroll', update, { passive: true });
        return () => el.removeEventListener('scroll', update);
    }, []);

    // Mouse drag-to-scroll (touch already scrolls natively). Snapping is paused
    // while dragging so the row follows the pointer, then resumes.
    const onPointerDown = (event) => {
        if (event.pointerType !== 'mouse' || event.button !== 0) return;
        drag.current = { x: event.clientX, left: track.current.scrollLeft };
        track.current.classList.add('is-dragging');
    };
    const onPointerMove = (event) => {
        if (!drag.current) return;
        track.current.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
    };
    const endDrag = () => {
        if (!drag.current) return;
        drag.current = null;
        track.current.classList.remove('is-dragging');
    };

    const scrollByCard = (direction) => {
        const el = track.current;
        const card = el?.querySelector('.review');
        if (!card) return;
        const gap = parseFloat(getComputedStyle(el).columnGap) || 0;
        el.scrollBy({ left: direction * (card.offsetWidth + gap), behavior: 'smooth' });
    };

    return (
        <section className="section testimonials" id="testimonials">
            <div className="container testimonials__head">
                <SectionHeading
                    index="06"
                    eyebrow="Kind words"
                    title={<>What our clients <span className="serif">say.</span></>}
                />
                <div className="testimonials__controls">
                    <button type="button" className="icon-btn icon-btn--lg" onClick={() => scrollByCard(-1)} aria-label="Previous reviews">
                        <FaArrowLeft aria-hidden="true" />
                    </button>
                    <button type="button" className="icon-btn icon-btn--lg" onClick={() => scrollByCard(1)} aria-label="Next reviews">
                        <FaArrowRight aria-hidden="true" />
                    </button>
                </div>
            </div>

            <ul
                className="testimonials__track"
                ref={track}
                tabIndex={0}
                aria-label="Client reviews"
                data-cursor="Drag"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerLeave={endDrag}
            >
                {testimonials.map((t) => (
                    <li className="review" key={`${t.name}-${t.review.slice(0, 16)}`}>
                        <FaQuoteLeft className="review__mark" aria-hidden="true" />
                        <blockquote className="review__text">{t.review}</blockquote>
                        <footer className="review__author">
                            {t.country && (
                                <img
                                    src={`https://flagsapi.com/${t.country}/flat/64.png`}
                                    alt=""
                                    width="28"
                                    height="28"
                                    loading="lazy"
                                />
                            )}
                            <div>
                                <p className="review__name">{t.name}</p>
                                {t.location && <p className="review__location">{t.location}</p>}
                            </div>
                        </footer>
                    </li>
                ))}
            </ul>
            <div className="container">
                <div className="testimonials__progress" ref={bar} aria-hidden="true"><span /></div>
            </div>
        </section>
    );
};

export default Testimonials;
