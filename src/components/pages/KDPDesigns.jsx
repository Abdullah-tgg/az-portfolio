import DesignGallery from '../design/DesignGallery';
import kdpBooks from '../../assets/data/kdp-books.json';

const KDPDesigns = () => (
    <DesignGallery
        hero={{
            eyebrow: 'Design · Amazon KDP',
            title: 'KDP book covers',
            subtitle: 'Kindle and print book covers built for shelf appeal and click-through.',
        }}
        items={kdpBooks}
    />
);

export default KDPDesigns;
