import useDocumentMeta from '../../hooks/useDocumentMeta';
import { FaCheck } from 'react-icons/fa6';
import PageHero from '../ui/PageHero';
import Button from '../ui/Button';
import abdullahImg from '../../assets/images/team/abdullah.png?w=640&format=webp';
import abeeraImg from '../../assets/images/team/abeera-zafar.png?w=640&format=webp';

const PEOPLE = [
    {
        name: 'Abeera Zafar',
        role: 'Designer & Content Creator',
        image: abeeraImg,
        bio: 'Abeera is a designer and content creator. She designs marketing material such as ebooks, workbooks, lead magnets, KDP book covers, fillable PDFs, flyers and brochures, and creates social media content, using AI tools to generate copy and visuals faster. She has designed more than 200 lead magnets for over 50 businesses.',
        skills: ['Lead-magnet ebook design', 'KDP & Kindle book covers', 'Workbooks, checklists, interactive PDFs', 'Social media content: posts, carousels, reels', 'AI content generation: copy, images and visuals', 'Flyers, brochures and brand collateral'],
    },
    {
        name: 'Abdullah',
        role: 'Full-Stack Engineer',
        image: abdullahImg,
        bio: 'Abdullah is a full-stack engineer. He builds web and mobile apps end to end, from the backend and APIs to the iOS, Android and web front ends, and adds AI features, video processing with FFmpeg and real-time audio and video with WebRTC. LoadMe Driver, Nsuna and Souqna are live, and Pizzeria Limone, Betsie and GymProJa are in progress.',
        skills: ['React, React Native and TypeScript', 'Node.js backends and APIs, Firebase', 'AI integrations: LLMs, chat and automation', 'Video and real-time: FFmpeg and WebRTC', 'Payments and App Store / Play Store releases'],
    },
];

const DetailedAbout = () => {
    useDocumentMeta('About', 'Nexmax is a two-person design and development studio in Islamabad, Pakistan.');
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
                    roof: <strong>design and content</strong> (lead-magnet ebooks, KDP book covers, social media and AI-generated content)
                    and <strong>engineering</strong> (web and mobile apps, AI features, video and real-time).
                </p>
                <p>
                    One brand, two crafts, zero hand-offs. If a project needs both an app and pages,
                    you talk to the same two people the whole way through.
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
                <p className="cta-band__title">Have a project in mind?</p>
                <Button to="/#contact">Let&apos;s chat</Button>
            </div>
        </section>
    </>
);
};

export default DetailedAbout;
