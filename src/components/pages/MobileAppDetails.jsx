import { MotionConfig } from 'motion/react';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import { useRef } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FaAppStoreIos, FaGooglePlay, FaGlobe, FaGithub, FaLink, FaArrowLeft } from 'react-icons/fa6';
import Gallery from '../ui/Gallery';
import useDragScroll from '../../hooks/useDragScroll';
import Button from '../ui/Button';
import RevealText from '../../motion/RevealText';
import apps from '../../assets/data/mobile-apps.json';
import { resolveImage, resolveScreen } from '../../assets/imageMap.js';

const STORE_LABELS = {
    appStore: { label: 'App Store', Icon: FaAppStoreIos },
    playStore: { label: 'Google Play', Icon: FaGooglePlay },
    website: { label: 'Website', Icon: FaGlobe },
    github: { label: 'GitHub', Icon: FaGithub },
};

const MobileAppDetails = () => {
    const { id } = useParams();
    const app = apps.find((a) => a.id === id);
    const strip = useRef(null);
    const stripBar = useRef(null);
    const dragHandlers = useDragScroll(strip, stripBar);
    useDocumentMeta(app ? `${app.title}, mobile app` : 'App not found', app?.description);

    if (!app) {
        return (
            <section className="not-found">
                <div className="container">
                    <h1 className="not-found__title">App not found</h1>
                    <Button to="/mobile-apps" variant="ghost">Back to all apps</Button>
                </div>
            </section>
        );
    }

    const links = Object.entries(app.links || {}).filter(([, url]) => Boolean(url));
    const images = app.images?.length ? app.images.map(resolveScreen) : [resolveImage(app.thumbnail)];
    const facts = [
        ['Platforms', app.platforms?.join(', ')],
        ['Stack', app.stack?.join(', ')],
        ['Role', app.role],
        ['Year', app.year],
    ].filter(([, value]) => value);

    return (
        <MotionConfig reducedMotion="user">
        <article className="app-detail">
            <div className="container">
                <Link to="/mobile-apps" className="back-link">
                    <FaArrowLeft aria-hidden="true" /> All mobile apps
                </Link>

                <div className="app-detail__grid">
                    <div className="app-detail__device reveal">
                        <div className="phone-frame phone-frame--lg">
                            <Gallery images={images} alt={`${app.title} screenshots`} autoPlay={3500} className="gallery--phone" size={[720, 1580]} />
                        </div>
                    </div>

                    <div className="app-detail__info">
                        <p className="eyebrow">Mobile app</p>
                        <RevealText as="h1" className="app-detail__title" immediate>{app.title}</RevealText>
                        {app.tagline && <p className="app-detail__tagline reveal">{app.tagline}</p>}
                        {app.description && <p className="app-detail__text reveal">{app.description}</p>}

                        {facts.length > 0 && (
                            <dl className="facts reveal">
                                {facts.map(([label, value]) => (
                                    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
                                ))}
                            </dl>
                        )}

                        {links.length > 0 && (
                            <div className="store-links reveal">
                                {links.map(([key, url]) => {
                                    const { label, Icon } = STORE_LABELS[key] || { label: key, Icon: FaLink };
                                    return (
                                        <a key={key} href={url} target="_blank" rel="noopener noreferrer" className="store-link">
                                            <Icon aria-hidden="true" /> {label}
                                        </a>
                                    );
                                })}
                            </div>
                        )}

                        <div className="reveal">
                            <Button to="/#contact">Build my app</Button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Every screen side by side: swipe, or drag with the mouse. */}
            {images.length > 1 && (
                <section className="screens" aria-label={`${app.title} screens`}>
                    <div className="container screens__head">
                        <p className="eyebrow">Screens</p>
                        <p className="screens__count">{images.length} screens</p>
                    </div>
                    <ul className="screens__track reveal reveal-stagger" ref={strip} data-cursor="Drag" {...dragHandlers}>
                        {images.map((src, i) => (
                            <li key={src}>
                                <div className="phone-frame screens__phone">
                                    <img src={src} alt={`${app.title} screen ${i + 1}`} loading="lazy" width="720" height="1564" draggable={false} />
                                </div>
                            </li>
                        ))}
                    </ul>
                    <div className="container">
                        <div className="testimonials__progress" ref={stripBar} aria-hidden="true"><span /></div>
                    </div>
                </section>
            )}
        </article>
        </MotionConfig>
    );
};

export default MobileAppDetails;
