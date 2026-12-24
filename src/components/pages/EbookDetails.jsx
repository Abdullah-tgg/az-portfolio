import { MotionConfig } from 'motion/react';
import useDocumentMeta from '../../hooks/useDocumentMeta';
import { useParams, Link } from 'react-router-dom';
import { FaArrowLeft } from 'react-icons/fa6';
import Gallery from '../ui/Gallery';
import Button from '../ui/Button';
import RevealText from '../../motion/RevealText';
import ebooks from '../../assets/data/ebooks.json';
import { resolveImage } from '../../assets/imageMap.js';

// Stand-alone page for one ebook (/ebook-details/:id), for sharing direct links.
const EbookDetails = () => {
    const { id } = useParams();
    const ebook = ebooks.find((item) => item.id === id);
    useDocumentMeta(ebook ? ebook.title.trim() : 'Project not found', ebook?.description);

    if (!ebook) {
        return (
            <section className="not-found">
                <div className="container">
                    <h1 className="not-found__title">Project not found</h1>
                    <Button to="/ebooks-designing" variant="ghost">See all ebooks</Button>
                </div>
            </section>
        );
    }

    return (
        <MotionConfig reducedMotion="user">
        <article className="app-detail">
            <div className="container">
                <Link to="/ebooks-designing" className="back-link">
                    <FaArrowLeft aria-hidden="true" /> All ebooks
                </Link>
                <div className="app-detail__grid app-detail__grid--wide">
                    <div className="reveal">
                        <Gallery images={ebook.images.map((image) => resolveImage(image))} alt={ebook.title.trim()} />
                    </div>
                    <div className="app-detail__info">
                        {ebook.language && <p className="eyebrow">{ebook.language}</p>}
                        <RevealText as="h1" className="app-detail__title" immediate>{ebook.title.trim()}</RevealText>
                        <p className="app-detail__text reveal">{ebook.description}</p>
                        <dl className="facts reveal">
                            {ebook.formats?.length > 0 && <div><dt>Formats</dt><dd>{ebook.formats.join(', ')}</dd></div>}
                            {ebook.deliverables && <div><dt>Deliverables</dt><dd>{ebook.deliverables}</dd></div>}
                        </dl>
                        <div className="reveal"><Button to="/#contact">Want one like this?</Button></div>
                    </div>
                </div>
            </div>
        </article>
        </MotionConfig>
    );
};

export default EbookDetails;
