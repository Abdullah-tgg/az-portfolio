import { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa6';

const SWIPE = 60; // px of drag that counts as a swipe

// Image slideshow: arrows, dots, keyboard arrows and swipe/drag.
// `autoPlay` (ms) advances on its own until the visitor interacts.
// `size` is the images' intrinsic width/height, so the browser can reserve space.
const Gallery = ({ images, alt, autoPlay = 0, className = '', size = [1600, 1200] }) => {
    const [[index, direction], setState] = useState([0, 0]);
    const [paused, setPaused] = useState(false);
    const count = images.length;

    const go = useCallback((step) => {
        setState(([current]) => [(current + step + count) % count, step]);
    }, [count]);

    useEffect(() => {
        if (!autoPlay || paused || count < 2) return;
        const timer = setInterval(() => go(1), autoPlay);
        return () => clearInterval(timer);
    }, [autoPlay, paused, count, go]);

    if (count === 0) return null;

    const onKeyDown = (event) => {
        if (event.key === 'ArrowLeft') { setPaused(true); go(-1); }
        if (event.key === 'ArrowRight') { setPaused(true); go(1); }
    };

    return (
        <div
            className={`gallery ${className}`}
            role="region"
            aria-roledescription="carousel"
            aria-label={alt}
            tabIndex={0}
            onKeyDown={onKeyDown}
            onPointerEnter={() => setPaused(true)}
            onPointerLeave={() => setPaused(false)}
        >
            <div className="gallery__viewport">
                <AnimatePresence initial={false} custom={direction} mode="popLayout">
                    <motion.img
                        key={index}
                        src={images[index]}
                        alt={`${alt} — image ${index + 1} of ${count}`}
                        className="gallery__image"
                        width={size[0]}
                        height={size[1]}
                        custom={direction}
                        variants={{
                            enter: (d) => ({ x: d >= 0 ? '30%' : '-30%', opacity: 0 }),
                            center: { x: 0, opacity: 1 },
                            exit: (d) => ({ x: d >= 0 ? '-30%' : '30%', opacity: 0 }),
                        }}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ type: 'spring', stiffness: 300, damping: 34 }}
                        drag={count > 1 ? 'x' : false}
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={0.6}
                        onDragEnd={(_, info) => {
                            if (info.offset.x < -SWIPE) { setPaused(true); go(1); }
                            else if (info.offset.x > SWIPE) { setPaused(true); go(-1); }
                        }}
                        draggable={false}
                    />
                </AnimatePresence>
            </div>

            {count > 1 && (
                <>
                    <button type="button" className="icon-btn gallery__arrow gallery__arrow--prev" onClick={() => { setPaused(true); go(-1); }} aria-label="Previous image">
                        <FaChevronLeft aria-hidden="true" />
                    </button>
                    <button type="button" className="icon-btn gallery__arrow gallery__arrow--next" onClick={() => { setPaused(true); go(1); }} aria-label="Next image">
                        <FaChevronRight aria-hidden="true" />
                    </button>
                    <div className="gallery__dots">
                        {images.map((_, i) => (
                            <button
                                key={i}
                                type="button"
                                className={`gallery__dot ${i === index ? 'is-active' : ''}`}
                                aria-label={`Show image ${i + 1}`}
                                aria-current={i === index}
                                onClick={() => { setPaused(true); setState([i, i > index ? 1 : -1]); }}
                            />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
};

export default Gallery;
