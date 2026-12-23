import useDocumentMeta from '../../hooks/useDocumentMeta';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import PageHero from '../ui/PageHero';
import useTilt from '../../motion/useTilt';
import apps from '../../assets/data/mobile-apps.json';
import { resolveScreen } from '../../assets/imageMap.js';
import abdullahImg from '../../assets/images/team/abdullah.png?w=160&format=webp';

const AppCard = ({ app }) => {
    const ref = useRef(null);
    useTilt(ref, 5);
    const live = Boolean(app.links?.appStore || app.links?.playStore);

    return (
        <Link to={`/mobile-apps/${app.id}`} className="app-card" ref={ref} data-cursor="View">
            <div className="app-card__screen">
                <div className="phone-frame phone-frame--sm">
                    <img src={resolveScreen(app.images?.[1] ?? app.images?.[0])} alt="" loading="lazy" />
                </div>
            </div>
            <div className="app-card__meta">
                <div>
                    <h2 className="app-card__title">{app.title}</h2>
                    {app.tagline && <p className="app-card__tagline">{app.tagline}</p>}
                </div>
                <span className={`badge ${live ? 'badge--live' : ''}`}>{live ? 'Live' : 'Built'}</span>
            </div>
            <FaArrowRight className="app-card__arrow" aria-hidden="true" />
            <span className="tilt-glare" aria-hidden="true" />
        </Link>
    );
};

const MobileApps = () => {
    useDocumentMeta('Mobile Apps', 'Production iOS and Android apps built end to end by Nexmax — React Native, payments and store releases.');
    return (
    <>
        <PageHero
            eyebrow="Development · Mobile Apps"
            title="Mobile apps"
            subtitle="Production iOS & Android apps built end to end by Nexmax — React Native, TypeScript, payments, store releases."
            credit={{ image: abdullahImg, name: 'Built by Abdullah', role: 'Mobile Developer at Nexmax' }}
        />
        <section className="section section--tight">
            <div className="container">
                <ul className="app-grid reveal reveal-stagger">
                    {apps.map((app) => (
                        <li key={app.id}><AppCard app={app} /></li>
                    ))}
                </ul>
            </div>
        </section>
    </>
);
};

export default MobileApps;
