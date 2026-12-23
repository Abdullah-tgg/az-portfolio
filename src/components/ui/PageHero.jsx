import RevealText from '../../motion/RevealText';

// Header block for inner pages: eyebrow, big title, subtitle, optional credit.
const PageHero = ({ eyebrow, title, subtitle, credit }) => (
    <header className="page-hero">
        <div className="container">
            {eyebrow && <p className="eyebrow reveal">{eyebrow}</p>}
            <RevealText as="h1" className="page-hero__title" immediate>{title}</RevealText>
            {subtitle && <p className="page-hero__subtitle reveal">{subtitle}</p>}
            {credit && (
                <div className="credit reveal">
                    <img src={credit.image} alt="" width="56" height="56" />
                    <div>
                        <p className="credit__name">{credit.name}</p>
                        <p className="credit__role">{credit.role}</p>
                    </div>
                </div>
            )}
        </div>
        <div className="page-hero__glow" aria-hidden="true" />
    </header>
);

export default PageHero;
