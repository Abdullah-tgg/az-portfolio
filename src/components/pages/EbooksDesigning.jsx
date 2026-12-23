import DesignGallery from '../design/DesignGallery';
import ebooks from '../../assets/data/ebooks.json';

const EbooksDesigning = () => (
    <DesignGallery
        hero={{
            eyebrow: 'Design · Ebooks & Lead Magnets',
            title: 'Ebooks & lead magnets',
            subtitle: 'Ebooks, print books, book covers, Kindle books, KDP books, flyers and brochures crafted to convert.',
        }}
        items={ebooks}
    />
);

export default EbooksDesigning;
