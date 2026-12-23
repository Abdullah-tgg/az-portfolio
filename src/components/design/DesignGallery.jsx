import { useCallback, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import PageHero from '../ui/PageHero';
import Modal from '../ui/Modal';
import Gallery from '../ui/Gallery';
import Button from '../ui/Button';
import { resolveImage } from '../../assets/imageMap.js';
import abeeraImg from '../../assets/images/team/abeera-zafar.png?w=160&format=webp';

// Shared by the Ebooks and KDP pages: a grid of projects, each opening a
// modal with its images and details.
const DesignGallery = ({ hero, items }) => {
    const [active, setActive] = useState(null);
    const close = useCallback(() => setActive(null), []);

    return (
        <>
            <PageHero
                {...hero}
                credit={{ image: abeeraImg, name: 'Designed by Abeera Zafar', role: 'Lead Designer at Nexmax' }}
            />

            <section className="section section--tight">
                <div className="container">
                    <ul className="project-grid reveal reveal-stagger">
                        {items.map((item) => (
                            <li key={item.id}>
                                <button type="button" className="project-card" onClick={() => setActive(item)} data-cursor="Open">
                                    <span className="project-card__media">
                                        <img src={resolveImage(item.images[0], 'thumb')} alt="" loading="lazy" />
                                    </span>
                                    <span className="project-card__meta">
                                        <span className="project-card__title">{item.title.trim()}</span>
                                        <span className="project-card__sub">
                                            {item.language}{item.images.length > 1 && ` · ${item.images.length} images`}
                                        </span>
                                    </span>
                                    <FaArrowRight className="project-card__arrow" aria-hidden="true" />
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>

            <Modal open={Boolean(active)} onClose={close} title={active?.title.trim()}>
                {active && (
                    <div className="project-detail">
                        <Gallery images={active.images.map((image) => resolveImage(image))} alt={active.title.trim()} />
                        <div className="project-detail__info">
                            {active.language && <p className="eyebrow">{active.language}</p>}
                            <p className="project-detail__text">{active.description}</p>
                            <dl className="facts">
                                {active.formats?.length > 0 && (
                                    <div><dt>Formats</dt><dd>{active.formats.join(', ')}</dd></div>
                                )}
                                {active.deliverables && (
                                    <div><dt>Deliverables</dt><dd>{active.deliverables}</dd></div>
                                )}
                            </dl>
                            <Button to="/#contact" onClick={close}>Want one like this?</Button>
                        </div>
                    </div>
                )}
            </Modal>
        </>
    );
};

export default DesignGallery;
