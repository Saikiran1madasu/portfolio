import { ReactLenis } from 'lenis/react';
import React, { useState, useCallback, Suspense, lazy, useLayoutEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import Preloader from './Preloader';
import { HeroGeometric } from './components/ui/shape-landing-hero';

// Lazy load heavy sections
const AboutSection2 = lazy(() => import('./components/AboutSection2'));
const ProjectsSection = lazy(() => import('./components/ProjectsSection'));
const SkillsSection = lazy(() => import('./components/SkillsSection'));
const CertificationsSection = lazy(() => import('./components/CertificationsSection'));
const TextSection = lazy(() => import('./components/TextSection'));
const Footer = lazy(() => import('./components/Footer'));
const FloatingDock = lazy(() => import('./components/FloatingDock'));
const PersonalProjectsSection = lazy(() => import('./components/PersonalProjectsSection'));
const ProjectDetailPage = lazy(() => import('./components/ProjectDetailPage'));

// Pictures shown on the home page: the preloader waits until they are downloaded and decoded too
const homeImages = Object.values(
    import.meta.glob(['./assets/personalproject/*.webp', './assets/footer_new_bg.webp'], { eager: true, import: 'default', query: '?url' })
);
const preloadImages = () =>
    Promise.all(
        homeImages.map(
            (src) =>
                new Promise((done) => {
                    const img = new Image();
                    img.onload = () => (img.decode ? img.decode().then(done, done) : done());
                    img.onerror = done;
                    img.src = src;
                })
        )
    );

// The preloader stays up until these sections and the home page pictures are all in
const preloadSections = () =>
    Promise.all([
        preloadImages(),
        import('./components/AboutSection2'),
        import('./components/SkillsSection'),
        import('./components/PersonalProjectsSection'),
        import('./components/ProjectsSection'),
        import('./components/CertificationsSection'),
        import('./components/TextSection'),
        import('./components/Footer'),
        import('./components/FloatingDock'),
    ]);

// FadeInWrapper component for smooth section transitions
const FadeInWrapper = ({ children }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
    >
        {children}
    </motion.div>
);

function HomePage() {
    // The preloader plays every time the home page loads, until it's ready (original behaviour).
    const [loading, setLoading] = useState(true);
    const finishLoading = useCallback(() => setLoading(false), []);

    useLayoutEffect(() => {
        if ('scrollRestoration' in window.history) {
            window.history.scrollRestoration = 'manual';
        }
        window.scrollTo(0, 0);
    }, []);

    return (
        <div className="app-container">
            <AnimatePresence mode="wait">
                {loading ? (
                    <Preloader key="preloader" finishLoading={finishLoading} waitFor={preloadSections} />
                ) : (
                    <motion.div
                        key="home"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="w-full relative"
                    >
                        <HeroGeometric
                            title1="Sai Kiran"
                            title2={["UI/UX Designer", "Full Stack Designer"]}
                        />
                        <Suspense fallback={<div className="min-h-screen bg-[#050506]" />}>
                            <FadeInWrapper><AboutSection2 /></FadeInWrapper>
                            <FadeInWrapper><SkillsSection /></FadeInWrapper>
                            {/* Case studies first: they're the strongest evidence of the work */}
                            <FadeInWrapper><PersonalProjectsSection /></FadeInWrapper>
                            <FadeInWrapper><ProjectsSection /></FadeInWrapper>
                            <FadeInWrapper><CertificationsSection /></FadeInWrapper>
                            <FadeInWrapper><TextSection /></FadeInWrapper>
                            <FadeInWrapper><Footer /></FadeInWrapper>
                            <FloatingDock />
                        </Suspense>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

function App() {
    const location = useLocation();

    // lerp 0.1: still smooth, but follows the wheel without the trailing "lag" that 0.05 caused
    return (
        <ReactLenis root options={{ lerp: 0.1, smoothWheel: true }}>
            <AnimatePresence mode="wait">
                <Routes location={location} key={location.pathname}>
                    <Route path="/" element={<HomePage />} />
                    <Route
                        path="/project/:slug"
                        element={
                            <Suspense fallback={<div className="min-h-screen bg-[#050506]" />}>
                                <ProjectDetailPage />
                            </Suspense>
                        }
                    />
                </Routes>
            </AnimatePresence>
        </ReactLenis>
    );
}

export default App;
