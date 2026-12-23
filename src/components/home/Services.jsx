import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowRight } from 'react-icons/fa6';
import useTilt from '../../motion/useTilt';
import SectionHeading from '../ui/SectionHeading';
import EbooksImg from '../../assets/images/services/1.png?w=900&format=webp';
import KdpImg from '../../assets/images/services/2.png?w=900&format=webp';
import MobileImg from '../../assets/images/services/3.png?w=900&format=webp';

const SERVICES = [
    {
        number: '01',
        title: 'Ebooks & Lead Magnets',
        text: 'Lead-magnet ebooks, workbooks, checklists and interactive PDFs that turn readers into leads.',
        tags: ['Lead magnets', 'Workbooks', 'Fillable PDFs'],
        to: '/ebooks-designing',
        image: EbooksImg,
    },
    {
        number: '02',
        title: 'KDP Books',
        text: 'Kindle and print covers and interiors built for shelf appeal and click-through.',
        tags: ['Kindle', 'Paperback', 'Covers & interiors'],
        to: '/kdp-designs',
        image: KdpImg,
    },
    {
        number: '03',
        title: 'Mobile Apps',
        text: 'Production iOS and Android apps, end to end — React Native, backend, payments and store releases.',
        tags: ['React Native', 'iOS & Android', 'Store releases'],
        to: '/mobile-apps',
        image: MobileImg,
    },
];

const ServiceCard = ({ service }) => {
    const ref = useRef(null);
    useTilt(ref, 6);

    return (
        <Link to={service.to} className="service-card" ref={ref} data-cursor="View">
            <div className="service-card__media">
                <img src={service.image} alt="" loading="lazy" width="900" height="619" />
            </div>
            <div className="service-card__body">
                <span className="service-card__number">{service.number}</span>
                <h3 className="service-card__title">{service.title}</h3>
                <p className="service-card__text">{service.text}</p>
                <ul className="tags">
                    {service.tags.map((tag) => <li key={tag}>{tag}</li>)}
                </ul>
                <span className="service-card__link">Explore <FaArrowRight aria-hidden="true" /></span>
            </div>
            <span className="tilt-glare" aria-hidden="true" />
        </Link>
    );
};

const Services = () => (
    <section className="section services" id="services">
        <div className="container">
            <SectionHeading
                index="02"
                eyebrow="What we do"
                title={<>Two crafts, <span className="serif">one roof.</span></>}
                intro="Design and development under one brand — when a project needs both pages and screens, you talk to the same people through the whole thing."
            />
            <div className="services__grid reveal-stagger reveal">
                {/* The wrapper takes the scroll reveal; the card inside takes the tilt. */}
                {SERVICES.map((service) => (
                    <div className="services__slot" key={service.to}>
                        <ServiceCard service={service} />
                    </div>
                ))}
            </div>
        </div>
    </section>
);

export default Services;
