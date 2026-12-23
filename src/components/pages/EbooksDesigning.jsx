import useDocumentMeta from '../../hooks/useDocumentMeta';
import DesignGallery from '../design/DesignGallery';
import ebooks from '../../assets/data/ebooks.json';

const EbooksDesigning = () => {
    useDocumentMeta('Ebooks & Lead Magnets', 'Lead-magnet ebooks, workbooks, checklists and interactive PDFs designed by Abeera Zafar at Nexmax.');
    return (
    <DesignGallery
        hero={{
            eyebrow: 'Design · Ebooks & Lead Magnets',
            title: 'Ebooks & lead magnets',
            subtitle: 'Ebooks, print books, book covers, Kindle books, KDP books, flyers and brochures crafted to convert.',
        }}
        items={ebooks}
    />
);
};

export default EbooksDesigning;
