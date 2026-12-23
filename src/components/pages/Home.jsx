import useDocumentMeta from '../../hooks/useDocumentMeta';
import HomeHero from '../home/HomeHero';
import HeroScene3D from '../home/HeroScene3D';
import { lazy, Suspense } from 'react';

// Everything below the hero is a separate chunk, so the first paint only
// waits for the hero's code.
const BelowTheFold = lazy(() => import('../home/BelowTheFold'));

const Home = () => {
    useDocumentMeta();
    return (
    <>
        <HeroScene3D />
        <HomeHero />
        <Suspense fallback={<div style={{ minHeight: '200vh' }} aria-busy="true" />}>
            <BelowTheFold />
        </Suspense>
    </>
);
};

export default Home;
