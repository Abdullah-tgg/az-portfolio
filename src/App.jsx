import { lazy, Suspense } from 'react';
import { Routes, Route, Link } from "react-router-dom";
import Header from './components/Header';
import Footer from './components/Footer';
import Whatsapp from "./components/Whatsapp";
import Home from './components/pages/Home';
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

// Keeps the page height while a route chunk loads, so the footer doesn't jump up.
const PageFallback = () => <div style={{ minHeight: '100vh' }} aria-busy="true" />;

const NotFound = () => (
  <section className="page-section text-center" style={{ minHeight: '70vh', paddingTop: '12rem' }}>
    <h1 className="text-uppercase">Page not found</h1>
    <p className="lead">That page doesn't exist or has moved.</p>
    <Link className="btn btn-primary btn-xl mt-3" to="/">Back to home</Link>
  </section>
);

const App = () => {
  useReveal();

  return (
    <>
      <Header />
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
      <Whatsapp />
      <Footer />
    </>
  );
}

export default App;
