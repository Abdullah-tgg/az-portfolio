import useDocumentMeta from '../../hooks/useDocumentMeta';
import { FaCheck } from 'react-icons/fa6';
import PageHero from '../ui/PageHero';
import Button from '../ui/Button';
import abdullahImg from '../../assets/images/team/abdullah.png?w=640&format=webp';
import abeeraImg from '../../assets/images/team/abeera-zafar.png?w=640&format=webp';

const PEOPLE = [
    {
        name: 'Abeera Zafar',
        role: 'Lead Designer',
        image: abeeraImg,
        bio: 'Abeera is a content designer specialising in marketing collateral — ebooks, workbooks, lead magnets, KDP book covers, fillable PDFs, flyers and brochures. She has shipped 200+ lead magnets for 50+ businesses and treats every page as a conversion surface.',
        skills: ['Lead-magnet ebook design', 'KDP & Kindle book covers', 'Workbooks, checklists, interactive PDFs', 'Flyers, brochures, social-media templates'],
    },
    {
        name: 'Abdullah',
        role: 'Mobile Developer',
        image: abdullahImg,
        bio: 'Abdullah builds production mobile apps end to end — React Native on iOS and Android, with the backend, payments and store-submission work included. Recent shipped work includes Nsuna and Souqna, plus in-progress builds for Pizzeria Limone, Betsie and GymProJa.',
        skills: ['React Native (iOS & Android)', 'TypeScript, Node.js, Firebase', 'Stripe & in-app payments', 'App Store & Play Store releases'],
    },
];

const DetailedAbout = () => {
    useDocumentMeta('About', 'Nexmax is a two-person design and mobile development studio in Islamabad, Pakistan.');
    return (
    <>
        <PageHero
            eyebrow="About"
            title="About Nexmax"
            subtitle="A small studio shipping polished design and software."
        />

        <section className="section section--tight">
            <div className="container about-intro reveal">
                <p>
                    Nexmax is a two-person studio that helps founders, publishers and small teams turn
                    rough ideas into things people actually use. We work across two crafts under one
                    roof: <strong>design</strong> (lead-magnet ebooks, KDP book covers, brand collateral)
                    and <strong>mobile development</strong> (production iOS and Android apps).
                </p>
                <p>
                    One brand, two crafts, zero hand-offs — when a project needs both screens and pages,
                    you talk to the same people through the whole thing.
                </p>
            </div>
        </section>

        <section className="section section--tight">
            <div className="container people">
                {PEOPLE.map((person) => (
                    <article className="profile reveal" key={person.name}>
                        <div className="profile__photo">
                            <img src={person.image} alt={person.name} loading="lazy" />
                        </div>
                        <div className="profile__body">
                            <p className="eyebrow">{person.role}</p>
                            <h2 className="profile__name">{person.name}</h2>
                            <p className="profile__bio">{person.bio}</p>
                            <ul className="checklist">
                                {person.skills.map((skill) => (
                                    <li key={skill}><FaCheck aria-hidden="true" /> {skill}</li>
                                ))}
                            </ul>
                        </div>
                    </article>
                ))}
            </div>
        </section>

        <section className="section section--tight">
            <div className="container cta-band reveal">
                <p className="cta-band__title">Have a project <span className="serif">in mind?</span></p>
                <Button to="/#contact">Let&apos;s chat</Button>
            </div>
        </section>
    </>
);
};

export default DetailedAbout;
