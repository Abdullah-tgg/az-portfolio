import RevealText from '../../motion/RevealText';

// "01 — Eyebrow" label above a large split-reveal heading.
const SectionHeading = ({ index, eyebrow, title, intro, align = 'left', as = 'h2' }) => (
    <div className={`section-heading section-heading--${align}`}>
        {(index || eyebrow) && (
            <p className="eyebrow reveal">
                {index && <span className="eyebrow__index">{index}</span>}
                {eyebrow}
            </p>
        )}
        <RevealText as={as} className="section-heading__title">{title}</RevealText>
        {intro && <p className="section-heading__intro reveal">{intro}</p>}
    </div>
);

export default SectionHeading;
