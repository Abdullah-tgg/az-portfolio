import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { canUse3D } from '../../three/capability';
import { usePreloaded } from '../../motion/boot';
import { whenIdle } from '../../three/idle';

// three.js + R3F are ~250 KB gzipped: load them in their own chunk, and only
// once the page is idle, so the HTML hero is never waiting on WebGL.
const Stage = lazy(() => import('../../three/Stage'));


// Mounts the fixed WebGL layer on the home page when the device can take it.
// Until it's ready (and whenever it can't run) the CSS collage in HomeHero is
// what visitors see; `html.has-3d` swaps one for the other.
const HeroScene3D = () => {
    const [eligible] = useState(canUse3D);
    const [load, setLoad] = useState(false);
    const [failed, setFailed] = useState(false);
    const preloaded = usePreloaded();

    // After the intro (if any), once the browser is idle: parsing three.js and
    // compiling shaders mid-intro made the intro stutter.
    useEffect(() => {
        if (!eligible || !preloaded) return;
        return whenIdle(() => setLoad(true));
    }, [eligible, preloaded]);

    useEffect(() => () => document.documentElement.classList.remove('has-3d', 'has-3d-ring', 'has-3d-apps'), []);

    const onReady = useCallback(() => document.documentElement.classList.add('has-3d'), []);
    const onRingReady = useCallback(() => document.documentElement.classList.add('has-3d-ring'), []);
    const onAppsReady = useCallback(() => document.documentElement.classList.add('has-3d-apps'), []);
    const onError = useCallback((error) => {
        console.warn('3D scene disabled:', error?.message ?? error);
        document.documentElement.classList.remove('has-3d', 'has-3d-ring', 'has-3d-apps');
        setFailed(true);
    }, []);

    if (!eligible || !load || failed) return null;

    // Portalled to <body>: the page wrapper animates with a CSS transform on
    // route changes, and a transformed ancestor would turn the canvas's
    // `position: fixed` into "fixed to the page", making it page-tall.
    return createPortal(
        <Suspense fallback={null}>
            <Stage onReady={onReady} onRingReady={onRingReady} onAppsReady={onAppsReady} onError={onError} />
        </Suspense>,
        document.body
    );
};

export default HeroScene3D;
