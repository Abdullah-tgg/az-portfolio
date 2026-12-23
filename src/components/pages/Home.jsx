import HomeHero from '../home/HomeHero';
import HeroScene3D from '../home/HeroScene3D';
import WorkMarquee from '../home/WorkMarquee';
import Services from '../home/Services';
import Stats from '../home/Stats';
import RingShowcase from '../home/RingShowcase';
import AppsShowcase from '../home/AppsShowcase';
import Studio from '../home/Studio';
import KineticBand from '../home/KineticBand';
import Testimonials from '../home/Testimonials';
import Contact from '../home/Contact';

const Home = () => (
    <>
        <HeroScene3D />
        <HomeHero />
        <WorkMarquee />
        <Services />
        <Stats />
        <RingShowcase />
        <AppsShowcase />
        <Studio />
        <KineticBand />
        <Testimonials />
        <Contact />
    </>
);

export default Home;
