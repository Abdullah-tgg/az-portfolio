import { lazy, Suspense } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { MotionConfig, motion } from 'motion/react';
import Header from './components/layout/Header';
import Footer from './components/layout/Footer';
import Whatsapp from './components/layout/Whatsapp';
import Home from './components/pages/Home';
import SmoothScroll from './motion/SmoothScroll';
import Cursor from './motion/Cursor';
import Preloader from './motion/Preloader';
import useReveal from './hooks/useReveal';

// The home page ships in the main bundle; every other page is split into its
// own chunk and loaded on first visit.
const Blogs = lazy(() => import('./components/pages/Blogs'));
const EbooksDesigning = lazy(() => import('./components/pages/EbooksDesigning'));
const EbookDetails = lazy(() => import('./components/pages/EbookDetails'));
const KDPDesigns = lazy(() => import('./components/pages/KDPDesigns'));
const MobileApps = lazy(() => import('./components/pages/MobileApps'));
const MobileAppDetails = lazy(() => import('./components/pages/MobileAppDetails'));
const DetailedAbout = lazy(() => import('./components/pages/DetailedAbout'));
const NotFound = lazy(() => import('./components/pages/NotFound'));

// Keeps the page height while a route chunk loads, so the footer doesn't jump up.
const PageFallback = () => <div style={{ minHeight: '100vh' }} aria-busy="true" />;

const App = () => {
    useReveal();
    const { pathname } = useLocation();

    return (
        // reducedMotion="user": Motion skips transform animations for visitors who ask for less motion.
        <MotionConfig reducedMotion="user">
        <SmoothScroll>
            <a href="#main" className="skip-link">Skip to content</a>
            <Preloader />
            <Cursor />
            <Header />
            {/* Each new page slides in. Keyed on the path so it replays per route. */}
            <motion.main
                id="main"
                key={pathname}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
                    <Suspense fallback={<PageFallback />}>
                        <Routes>
                            <Route path="/" element={<Home />} />
                            <Route path="/blogs" element={<Blogs />} />
                            <Route path="/DetailedAbout" element={<DetailedAbout />} />
                            <Route path="/ebooks-designing" element={<EbooksDesigning />} />
                            <Route path="/ebook-details/:id" element={<EbookDetails />} />
                            <Route path="/kdp-designs" element={<KDPDesigns />} />
                            <Route path="/mobile-apps" element={<MobileApps />} />
                            <Route path="/mobile-apps/:id" element={<MobileAppDetails />} />
                            <Route path="*" element={<NotFound />} />
                        </Routes>
                    </Suspense>
            </motion.main>
            <Footer />
            <Whatsapp />
        </SmoothScroll>
        </MotionConfig>
    );
};

export default App;
