import { MotionConfig } from 'motion/react';
import { useCallback, useState } from 'react';
import { FaArrowRight } from 'react-icons/fa6';
import PageHero from '../ui/PageHero';
import ProjectModal from './ProjectModal';
import { resolveImage } from '../../assets/imageMap.js';
import abeeraImg from '../../assets/images/team/abeera-zafar.png?w=160&format=webp';

// Shared by the Ebooks and KDP pages: a grid of projects, each opening a
// modal with its images and details.
const DesignGallery = ({ hero, items }) => {
    const [active, setActive] = useState(null);
    const close = useCallback(() => setActive(null), []);

    return (
        <MotionConfig reducedMotion="user">
            <PageHero
                {...hero}
                credit={{ image: abeeraImg, name: 'Designed by Abeera Zafar', role: 'Designer & Content Creator at Nexmax' }}
            />

            <section className="section section--tight">
                <div className="container">
                    <ul className="project-grid reveal reveal-stagger">
                        {items.map((item) => (
                            <li key={item.id}>
                                <button type="button" className="project-card" onClick={() => setActive(item)} data-cursor="Open">
                                    <span className="project-card__media">
                                        <img src={resolveImage(item.images[0], 'thumb')} alt="" loading="lazy" width="800" height="600" />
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

            <ProjectModal item={active} onClose={close} />
        </MotionConfig>
    );
};

export default DesignGallery;
