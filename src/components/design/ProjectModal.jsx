import Modal from '../ui/Modal';
import Gallery from '../ui/Gallery';
import Button from '../ui/Button';
import { resolveImage } from '../../assets/imageMap.js';

// Details for one ebook / KDP project: its images plus description and facts.
// Used by the Ebooks and KDP pages and by the home page showcase ring.
const ProjectModal = ({ item, onClose }) => (
    <Modal open={Boolean(item)} onClose={onClose} title={item?.title.trim()}>
        {item && (
            <div className="project-detail">
                <Gallery images={item.images.map((image) => resolveImage(image))} alt={item.title.trim()} />
                <div className="project-detail__info">
                    {item.language && <p className="eyebrow">{item.language}</p>}
                    <p className="project-detail__text">{item.description}</p>
                    <dl className="facts">
                        {item.formats?.length > 0 && (
                            <div><dt>Formats</dt><dd>{item.formats.join(', ')}</dd></div>
                        )}
                        {item.deliverables && (
                            <div><dt>Deliverables</dt><dd>{item.deliverables}</dd></div>
                        )}
                    </dl>
                    <Button to="/#contact" onClick={onClose}>Want one like this?</Button>
                </div>
            </div>
        )}
    </Modal>
);

export default ProjectModal;
