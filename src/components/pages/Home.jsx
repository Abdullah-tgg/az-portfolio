import useDocumentMeta from '../../hooks/useDocumentMeta';
import HomeHero from '../home/HomeHero';
import HeroScene3D from '../home/HeroScene3D';
import { lazy, Suspense } from 'react';
import { usePreloaded } from '../../motion/boot';

// Everything below the hero is a separate chunk, so the first paint only
// waits for the hero's code.
const BelowTheFold = lazy(() => import('../home/BelowTheFold'));

const BelowTheFoldFallback = () => <div style={{ minHeight: '200vh' }} aria-busy="true" />;

const Home = () => {
    useDocumentMeta();
    // Wait for the intro so its animation has the main thread to itself.
    const preloaded = usePreloaded();
    return (
    <>
        <HeroScene3D />
        <HomeHero />
        <Suspense fallback={<BelowTheFoldFallback />}>
            {preloaded ? <BelowTheFold /> : <BelowTheFoldFallback />}
        </Suspense>
    </>
);
};

export default Home;
