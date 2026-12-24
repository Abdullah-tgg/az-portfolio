import { useEffect, useRef } from 'react';
import { gsap, SplitText, useGSAP, prefersReducedMotion } from './gsap';
import { useHeroRevealed } from './boot';

// Splits its text into lines and slides each line up from behind a mask.
// `immediate` plays on load (hero headings); otherwise it plays when the text
// scrolls into view. Screen readers get the plain text via aria-label.
//
// Immediate headings are split straight away (while the intro still covers
// them) but only play once the intro starts leaving: splitting is layout work,
// and doing it at that moment made the intro's exit stutter.
const RevealText = ({ as: Tag = 'h2', children, className, immediate = false, delay = 0, ...rest }) => {
    const ref = useRef(null);
    const tween = useRef(null);
    const revealed = useHeroRevealed();
    const revealedRef = useRef(revealed);

    useGSAP(() => {
        if (prefersReducedMotion()) return;
        SplitText.create(ref.current, {
            type: 'lines',
            mask: 'lines',
            linesClass: 'split-line',
            autoSplit: true,
            aria: 'auto',
            onSplit: (self) => {
                tween.current = gsap.from(self.lines, {
                    yPercent: 110,
                    duration: 1.1,
                    ease: 'expo.out',
                    stagger: 0.09,
                    delay,
                    paused: immediate && !revealedRef.current,
                    scrollTrigger: immediate
                        ? undefined
                        : { trigger: ref.current, start: 'top 88%', once: true },
                });
                return tween.current;
            },
        });
    }, { scope: ref });

    useEffect(() => {
        revealedRef.current = revealed;
        if (immediate && revealed) tween.current?.play();
    }, [immediate, revealed]);

    return (
        <Tag ref={ref} className={className} {...rest}>
            {children}
        </Tag>
    );
};

export default RevealText;
