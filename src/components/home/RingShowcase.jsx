import { useCallback, useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowRight } from 'react-icons/fa6';
import SectionHeading from '../ui/SectionHeading';
import ProjectModal from '../design/ProjectModal';
import { SHOWCASE } from '../../assets/data/showcase.js';
import { resolveImage } from '../../assets/imageMap.js';
import { ringInput, ringEvents } from '../../three/ringInput';

const DRAG_THRESHOLD = 6;      // px before a press counts as a drag, not a click
const DRAG_RADIANS_PER_PX = 0.005;

const ringActive = () => document.documentElement.classList.contains('has-3d-ring');

// Home page showcase. With WebGL, the 3D ring (src/three/Ring.jsx) is drawn
// over `.ring__stage` and this component supplies the drag input, captions and
// the modal. Without it, the stage shows a swipeable row of the same covers.
const RingShowcase = () => {
    const [active, setActive] = useState(null);
    const [front, setFront] = useState(0);
    const drag = useRef(null);

    useEffect(() => ringEvents.on('open', (index) => setActive(SHOWCASE[index])), []);
    useEffect(() => ringEvents.on('front', setFront), []);

    const close = useCallback(() => setActive(null), []);

    const onPointerDown = (event) => {
        if (!ringActive() || event.button !== 0) return;
        ringInput.dragged = false;
        drag.current = { x: event.clientX, startX: event.clientX };
    };
    const onPointerMove = (event) => {
        if (!drag.current) return;
        const dx = event.clientX - drag.current.x;
        drag.current.x = event.clientX;
        ringInput.target += dx * DRAG_RADIANS_PER_PX;
        if (Math.abs(event.clientX - drag.current.startX) > DRAG_THRESHOLD) ringInput.dragged = true;
    };
    const endDrag = () => { drag.current = null; };

    const current = SHOWCASE[front];

    return (
        <section className="section ring" id="showcase">
            <div className="container">
                <SectionHeading
                    index="03"
                    eyebrow="Design showcase"
                    title={<>Every page, <span className="serif">designed to convert.</span></>}
                    intro="Lead magnets, workbooks, planners and KDP books — browse the collection and open any project."
                />
            </div>

            <div
                className="ring__stage"
                onPointerDown={onPointerDown}
                onPointerMove={onPointerMove}
                onPointerUp={endDrag}
                onPointerCancel={endDrag}
                onPointerLeave={endDrag}
                data-cursor="Drag"
            >
                {/* Shown when the 3D ring isn't running (phones, reduced motion, no WebGL). */}
                <ul className="ring__fallback" aria-label="Design projects">
                    {SHOWCASE.map((item) => (
                        <li key={item.key}>
                            <button type="button" className="ring__card" onClick={() => setActive(item)}>
                                <img src={resolveImage(item.images[0], 'thumb')} alt="" loading="lazy" />
                                <span className="ring__card-title">{item.title.trim()}</span>
                                <span className="ring__card-kind">{item.kind}</span>
                            </button>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="container ring__controls">
                <div className="ring__caption" aria-live="polite">
                    <span className="ring__count">{String(front + 1).padStart(2, '0')} / {SHOWCASE.length}</span>
                    <span className="ring__title">{current.title.trim()}</span>
                    <span className="ring__kind">{current.kind}</span>
                </div>
                <div className="ring__buttons">
                    <button type="button" className="icon-btn icon-btn--lg" onClick={() => ringEvents.emit('step', -1)} aria-label="Previous project">
                        <FaArrowLeft aria-hidden="true" />
                    </button>
                    <button type="button" className="btn btn--ghost" onClick={() => setActive(current)}>
                        <span className="btn__label">Open project</span>
                    </button>
                    <button type="button" className="icon-btn icon-btn--lg" onClick={() => ringEvents.emit('step', 1)} aria-label="Next project">
                        <FaArrowRight aria-hidden="true" />
                    </button>
                </div>
            </div>

            <div className="container ring__links">
                <Link to="/ebooks-designing">All ebooks &amp; lead magnets <FaArrowRight aria-hidden="true" /></Link>
                <Link to="/kdp-designs">All KDP books <FaArrowRight aria-hidden="true" /></Link>
            </div>

            <ProjectModal item={active} onClose={close} />
        </section>
    );
};

export default RingShowcase;
