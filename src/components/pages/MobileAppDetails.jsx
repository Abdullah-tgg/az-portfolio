import { MotionConfig } from 'motion/react';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import { useParams, Link } from 'react-router-dom';
import { FaAppStoreIos, FaGooglePlay, FaGlobe, FaGithub, FaLink, FaArrowLeft } from 'react-icons/fa6';
import Gallery from '../ui/Gallery';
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
    useDocumentMeta(app ? `${app.title} — Mobile app` : 'App not found', app?.description);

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
        </article>
        </MotionConfig>
    );
};

export default MobileAppDetails;
