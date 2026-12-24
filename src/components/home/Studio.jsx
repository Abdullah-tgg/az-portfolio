import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import abdullahImg from '../../assets/images/team/abdullah.png?w=480&format=webp';
import abeeraImg from '../../assets/images/team/abeera-zafar.png?w=480&format=webp';

const TEAM = [
    {
        name: 'Abeera Zafar',
        role: 'Designer & Content Creator',
        focus: 'Ebooks, KDP covers, social media content and AI-generated content.',
        image: abeeraImg,
    },
    {
        name: 'Abdullah',
        role: 'Full-Stack Engineer',
        focus: 'Web and mobile apps, AI integrations, video and real-time features.',
        image: abdullahImg,
    },
];

const Studio = () => (
    <section className="section studio" id="studio">
        <div className="container studio__inner">
            <div className="studio__copy">
                <SectionHeading
                    eyebrow="About us"
                    title="Who we are"
                />
                <p className="studio__text reveal">
                    Nexmax is a two-person studio: Abeera does the design and content, and Abdullah
                    does the engineering. We work with founders, publishers and small teams on
                    lead-magnet ebooks, KDP book covers, social media content, web and mobile apps,
                    and AI features.
                </p>
                <div className="reveal">
                    <Button to="/DetailedAbout" variant="ghost">More about us</Button>
                </div>
            </div>

            <div className="studio__team reveal reveal-stagger">
                {TEAM.map((person) => (
                    <figure className="person" key={person.name}>
                        <div className="person__photo">
                            <img src={person.image} alt={person.name} loading="lazy" width="480" height="480" />
                        </div>
                        <figcaption>
                            <p className="person__name">{person.name}</p>
                            <p className="person__role">{person.role}</p>
                            <p className="person__focus">{person.focus}</p>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </div>
    </section>
);

export default Studio;
