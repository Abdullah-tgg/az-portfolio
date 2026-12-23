import useDocumentMeta from '../../hooks/useDocumentMeta';
import DesignGallery from '../design/DesignGallery';
import kdpBooks from '../../assets/data/kdp-books.json';

const KDPDesigns = () => {
    useDocumentMeta('KDP Book Covers', 'Kindle and print book covers and interiors designed for Amazon KDP by Nexmax.');
    return (
    <DesignGallery
        hero={{
            eyebrow: 'Design · Amazon KDP',
            title: 'KDP book covers',
            subtitle: 'Kindle and print book covers built for shelf appeal and click-through.',
        }}
        items={kdpBooks}
    />
);
};

export default KDPDesigns;
