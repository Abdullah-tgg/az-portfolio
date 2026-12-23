import { useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from './gsap';

// Splits its text into lines and slides each line up from behind a mask.
// `immediate` plays on mount (hero headings); otherwise it plays when the
// text scrolls into view. Screen readers get the plain text via aria-label.
const RevealText = ({ as: Tag = 'h2', children, className, immediate = false, delay = 0, ...rest }) => {
    const ref = useRef(null);

    useGSAP(() => {
        if (prefersReducedMotion()) return;
        SplitText.create(ref.current, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            aria: 'auto',
            onSplit: (self) =>
                gsap.from(self.lines, {
                    yPercent: 110,
                    duration: 1.1,
                    ease: 'expo.out',
                    stagger: 0.09,
                    delay,
                    scrollTrigger: immediate
                        ? undefined
                        : { trigger: ref.current, start: 'top 88%', once: true },
                }),
        });
    }, { scope: ref });

    return (
        <Tag ref={ref} className={className} {...rest}>
            {children}
        </Tag>
    );
};

export default RevealText;
