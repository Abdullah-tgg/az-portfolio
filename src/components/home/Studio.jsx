import SectionHeading from '../ui/SectionHeading';
import Button from '../ui/Button';
import abdullahImg from '../../assets/images/team/abdullah.png?w=480&format=webp';
import abeeraImg from '../../assets/images/team/abeera-zafar.png?w=480&format=webp';

const TEAM = [
    {
        name: 'Abeera Zafar',
        role: 'Lead Designer',
        focus: 'Ebooks, lead magnets, KDP covers, brand collateral.',
        image: abeeraImg,
    },
    {
        name: 'Abdullah',
        role: 'Mobile Developer',
        focus: 'React Native apps for iOS & Android, end to end.',
        image: abdullahImg,
    },
];

const Studio = () => (
    <section className="section studio" id="studio">
        <div className="container studio__inner">
            <div className="studio__copy">
                <SectionHeading
                    index="04"
                    eyebrow="The studio"
                    title={<>Small on purpose, <span className="serif">hands-on</span> by design.</>}
                />
                <p className="studio__text reveal">
                    Nexmax is a small, hands-on studio that ships polished design and software.
                    We help founders, publishers and small teams turn rough ideas into things
                    people actually use — from lead-magnet ebooks and KDP book covers to
                    production mobile apps on iOS and Android.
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
