import { useEffect, useRef } from 'react';

// Horizontal scroll rows: mouse drag-to-scroll (touch scrolls natively) and
// an optional progress bar. Snapping is paused while dragging so the row
// follows the pointer. Spread the returned handlers onto the track element;
// put the `.is-dragging` styles in CSS.
export default function useDragScroll(trackRef, barRef) {
    const drag = useRef(null);

    useEffect(() => {
        const el = trackRef.current;
        if (!el || !barRef) return;
        const update = () => {
            const max = el.scrollWidth - el.clientWidth;
            barRef.current?.style.setProperty('--progress', max > 0 ? el.scrollLeft / max : 0);
        };
        update();
        el.addEventListener('scroll', update, { passive: true });
        return () => el.removeEventListener('scroll', update);
    }, [trackRef, barRef]);

    const endDrag = () => {
        if (!drag.current) return;
        drag.current = null;
        trackRef.current?.classList.remove('is-dragging');
    };

    return {
        onPointerDown: (event) => {
            if (event.pointerType !== 'mouse' || event.button !== 0) return;
            drag.current = { x: event.clientX, left: trackRef.current.scrollLeft };
            trackRef.current.classList.add('is-dragging');
        },
        onPointerMove: (event) => {
            if (!drag.current) return;
            trackRef.current.scrollLeft = drag.current.left - (event.clientX - drag.current.x);
        },
        onPointerUp: endDrag,
        onPointerLeave: endDrag,
    };
}
