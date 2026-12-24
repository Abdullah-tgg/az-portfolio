import { Component, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import {
    Environment,
    Float,
    Image,
    Lightformer,
    PerformanceMonitor,
    PresentationControls,
    RoundedBox,
    useTexture,
} from '@react-three/drei';
import { easing } from 'maath';
import { MathUtils, SRGBColorSpace } from 'three';
import { OBJECTS, CARD_ASPECT, PHONE } from './stations';
import { createScrollLayout } from './scrollLayout';
import Ring from './Ring';
import { whenIdle } from './idle';
import AppPhone from './AppPhone';
import { resolveImage, resolveScreen } from '../assets/imageMap.js';

// ---------- Objects ----------

// Mockup photos on tilted cards: anisotropic filtering keeps them crisp at an angle.
const sharpen = (texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 16;
};
const useSharpTexture = (url) => useTexture(url, sharpen);

const Card = ({ url }) => {
    const texture = useSharpTexture(url);
    return (
    <group>
        {/* A thin slab behind the image gives the card an edge when it tilts. */}
        <RoundedBox args={[1.03, CARD_ASPECT + 0.03, 0.035]} radius={0.03} smoothness={4} position-z={-0.022}>
            <meshStandardMaterial color="#202027" roughness={0.45} metalness={0.3} />
        </RoundedBox>
        <Image texture={texture} scale={[1, CARD_ASPECT]} radius={0.04} transparent toneMapped={false} />
    </group>
    );
};

const Phone = ({ screenUrl }) => {
    const screen = useSharpTexture(screenUrl);
    const grab = (cursor) => () => { document.body.style.cursor = cursor; };
    return (
        <PresentationControls
            global={false}
            cursor={false}
            snap
            speed={1.6}
            polar={[-0.35, 0.35]}
            azimuth={[-0.9, 0.9]}
            config={{ mass: 1, tension: 170, friction: 22 }}
        >
            <group onPointerOver={grab('grab')} onPointerOut={grab('')} onPointerDown={grab('grabbing')} onPointerUp={grab('grab')}>
                <RoundedBox args={[PHONE.width, PHONE.height, PHONE.depth]} radius={PHONE.radius} smoothness={6}>
                    <meshStandardMaterial color="#17171c" metalness={0.85} roughness={0.28} />
                </RoundedBox>
                <Image
                    texture={screen}
                    scale={[PHONE.screenWidth, PHONE.screenHeight]}
                    radius={0.1}
                    position-z={PHONE.depth / 2 + 0.002}
                    transparent
                    toneMapped={false}
                />
            </group>
        </PresentationControls>
    );
};

// ---------- Travelling between stations ----------

const lerp3 = (a, b, k) => [MathUtils.lerp(a[0], b[0], k), MathUtils.lerp(a[1], b[1], k), MathUtils.lerp(a[2], b[2], k)];

// One object, steered every frame toward where the current scroll says it should be.
const Traveler = ({ object, layout, progressRef, ready, children }) => {
    const ref = useRef(null);

    useFrame((state, delta) => {
        const group = ref.current;
        if (!group) return;
        const t = progressRef.current;
        const vp = state.viewport.getCurrentViewport(state.camera, [0, 0, 0]);
        const wpp = vp.height / layout.viewportH; // world units per CSS pixel at z = 0
        const scrollY = window.scrollY;

        // Station 0: where the collage card sat, moving up with the page.
        const stageW = layout.stage.width * wpp;
        const stageX = (layout.stage.cx - layout.viewportW / 2) * wpp;
        const stageY = -(layout.stage.cy - scrollY - layout.viewportH / 2) * wpp;
        const h = object.hero;
        const heroScale = h.width * stageW;
        const hero = { pos: [stageX + h.u * stageW, stageY + h.v * stageW, h.z], rot: h.rot, scale: heroScale };

        // Station 1: floating in the background.
        const d = object.drift;
        const drift = { pos: [d.fx * vp.width, d.fy * vp.height, d.z], rot: d.rot, scale: heroScale * d.scale };

        // Station 2: gone, up and away.
        const exit = { pos: [drift.pos[0] * 1.3, drift.pos[1] + vp.height, drift.pos[2] - 3], rot: drift.rot, scale: 0 };

        const [from, to, k] = t <= 1 ? [hero, drift, t] : [drift, exit, t - 1];
        const pos = lerp3(from.pos, to.pos, k);
        const rot = lerp3(from.rot, to.rot, k);
        let scale = MathUtils.lerp(from.scale, to.scale, k);

        // Pointer parallax: nearer objects move more.
        const px = state.pointer.x, py = state.pointer.y;
        pos[0] += px * object.depth * 0.22;
        pos[1] += py * object.depth * 0.16;
        rot[0] += -py * 0.12;
        rot[1] += px * 0.18;

        if (!ready) scale = 0.0001; // grow in once textures are ready
        if (![...pos, ...rot, scale].every(Number.isFinite)) return;

        easing.damp3(group.position, pos, 0.2, delta);
        easing.dampE(group.rotation, rot, 0.3, delta);
        easing.damp3(group.scale, [scale, scale, scale], ready ? 0.35 : 0.01, delta);
        group.visible = group.scale.x > 0.002;

        // Once drifting behind the content, the objects fade into the background
        // (dimmer, desaturated) so headings and text always read over them.
        const backdrop = Math.min(t, 1);
        if (backdrop !== group.userData.backdrop) {
            group.userData.backdrop = backdrop;
            const brightness = 1 - backdrop * 0.68;
            group.traverse((child) => {
                const material = child.material;
                if (!material) return;
                if ('grayscale' in material) {           // drei Image (photos, screen)
                    material.color.setScalar(brightness);
                    material.grayscale = backdrop * 0.5;
                } else if (material.color) {             // slabs and phone body
                    material.userData.baseColor ??= material.color.clone();
                    material.color.copy(material.userData.baseColor).multiplyScalar(brightness);
                }
            });
        }
    });

    return (
        <group ref={ref} scale={0.0001} position={[0, -2, 0]}>
            <Float speed={object.float.speed} rotationIntensity={object.float.rotation} floatIntensity={object.float.intensity}>
                {children}
            </Float>
        </group>
    );
};

// ---------- Scene ----------

// Is a DOM-anchored 3D section on (or near) the screen?
const near = (selector, margin) => {
    const el = document.querySelector(selector);
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return rect.bottom > -margin && rect.top < window.innerHeight + margin;
};
const RING = '.ring__stage';
const APPS = '.apps-showcase';
const anySectionNear = (margin) => near(RING, margin) || near(APPS, margin);

const Scene = ({ ready, onRingReady, onAppsReady }) => {
    const { setFrameloop } = useThree();
    // Created once: { layout, measure, progress }. measure() updates `layout` in
    // place; the per-frame progress value lives in a ref.
    const [scroll] = useState(createScrollLayout);
    const progressRef = useRef(0);

    // Keep the measurements in step with the page layout.
    useEffect(() => {
        scroll.measure();
        const onResize = () => scroll.measure();
        const observer = new ResizeObserver(onResize);
        observer.observe(document.body);
        window.addEventListener('resize', onResize);
        document.fonts?.ready.then(onResize);
        return () => {
            observer.disconnect();
            window.removeEventListener('resize', onResize);
        };
    }, [scroll]);

    // The ring (30 textures) and the app phone (5 screens) are prepared in idle
    // time once the hero is up, so the work is done before the visitor scrolls
    // to them (doing it on approach caused a hitch mid-scroll). Approaching
    // them early still mounts them straight away.
    const [ringMounted, setRingMounted] = useState(false);
    const [appsMounted, setAppsMounted] = useState(false);
    useEffect(() => {
        if (!ready) return;
        let cancelNext = () => {};
        const cancel = whenIdle(() => {
            setRingMounted(true);
            cancelNext = whenIdle(() => setAppsMounted(true), 4000);
        }, 4000);
        return () => { cancel(); cancelNext(); };
    }, [ready]);

    // Rendering stops while nothing 3D is on screen (hero objects gone, ring
    // out of view); scrolling back to either restarts it.
    useEffect(() => {
        const onScroll = () => {
            if (scroll.progress() < 1.98 || anySectionNear(200)) setFrameloop('always');
            if (near(RING, window.innerHeight * 1.5)) setRingMounted(true);
            if (near(APPS, window.innerHeight * 1.5)) setAppsMounted(true);
        };
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, [scroll, setFrameloop]);

    // Only pause once nothing has needed drawing for a while: the travellers
    // shrink away over ~1s, and pausing earlier (e.g. after a jump straight
    // past the stats band) would freeze their last frame on screen.
    const idleSince = useRef(null);
    useFrame((state) => {
        progressRef.current = scroll.progress();
        const idle = progressRef.current >= 1.999 && !anySectionNear(200);
        if (!idle) {
            idleSince.current = null;
            return;
        }
        idleSince.current ??= state.clock.elapsedTime;
        if (state.clock.elapsedTime - idleSince.current > 2) setFrameloop('never');
    }, -1); // before the travellers read it

    return (
        <>
            {OBJECTS.map((object) => (
                <Traveler key={object.id} object={object} layout={scroll.layout} progressRef={progressRef} ready={ready}>
                    {object.kind === 'phone'
                        ? <Phone screenUrl={resolveScreen(object.screen)} />
                        : <Card url={resolveImage(object.image, 'thumb')} />}
                </Traveler>
            ))}
            {ringMounted && (
                // Its own boundary: the hero never waits for the ring's textures.
                <Suspense fallback={null}>
                    <Ring onReady={onRingReady} />
                </Suspense>
            )}
            {appsMounted && (
                <Suspense fallback={null}>
                    <AppPhone onReady={onAppsReady} />
                </Suspense>
            )}
        </>
    );
};

// Studio lighting from soft light panels: reflections for the phone's metal
// body, with no HDR file to download.
const Lighting = () => (
    <>
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 6, 6]} intensity={1.4} />
        <Environment resolution={256}>
            <Lightformer form="rect" intensity={3} color="#ffffff" position={[0, 4, 4]} scale={[10, 1.5, 1]} rotation-x={Math.PI / 2.5} />
            <Lightformer form="rect" intensity={2} color="#00a0f8" position={[-6, 0, 2]} scale={[2, 8, 1]} rotation-y={Math.PI / 2} />
            <Lightformer form="rect" intensity={1.5} color="#ffffff" position={[6, -1, 2]} scale={[2, 6, 1]} rotation-y={-Math.PI / 2} />
            <Lightformer form="circle" intensity={1} color="#7fd0ff" position={[0, -4, -4]} scale={4} />
        </Environment>
    </>
);

// Tells the page the textures are loaded: it renders inside the same Suspense
// boundary as the scene, so it only mounts once everything is ready.
const Ready = ({ onReady }) => {
    useEffect(() => { onReady(); }, [onReady]);
    return null;
};

// A WebGL failure (lost context, driver bug) must never take the page down:
// report it and render nothing, and the CSS collage takes over.
class SceneBoundary extends Component {
    state = { failed: false };
    static getDerivedStateFromError() { return { failed: true }; }
    componentDidCatch(error) { this.props.onError?.(error); }
    render() { return this.state.failed ? null : this.props.children; }
}

const Stage = ({ onReady, onRingReady, onAppsReady, onError }) => {
    const [ready, setReady] = useState(false);
    // Native resolution on Retina screens (capped at 2x); PerformanceMonitor
    // steps down only if the device can't keep up. A fixed 1.5x cap looked soft.
    const maxDpr = Math.min(window.devicePixelRatio || 1, 2);
    const [dpr, setDpr] = useState(maxDpr);

    const handleReady = useMemo(() => () => { setReady(true); onReady?.(); }, [onReady]);

    return (
        <SceneBoundary onError={onError}>
            <Canvas
                className="stage-canvas"
                eventSource={document.body}
                eventPrefix="client"
                dpr={dpr}
                camera={{ position: [0, 0, 10], fov: 35 }}
                gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
                onCreated={({ gl }) => {
                    gl.domElement.addEventListener('webglcontextlost', () => onError?.(new Error('WebGL context lost')));
                }}
            >
                <PerformanceMonitor onDecline={() => setDpr(Math.max(1, maxDpr * 0.75))} onIncline={() => setDpr(maxDpr)} flipflops={3} onFallback={() => setDpr(Math.max(1, maxDpr * 0.75))} />
                <Suspense fallback={null}>
                    <Lighting />
                    <Scene ready={ready} onRingReady={onRingReady} onAppsReady={onAppsReady} />
                    <Ready onReady={handleReady} />
                </Suspense>
            </Canvas>
        </SceneBoundary>
    );
};

export default Stage;
