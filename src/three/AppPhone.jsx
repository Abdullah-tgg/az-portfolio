import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Float, Image, RoundedBox, useTexture } from '@react-three/drei';
import { easing } from 'maath';
import { SRGBColorSpace } from 'three';
import { APP_SHOWCASE } from '../assets/data/appShowcase.js';
import { PHONE } from './stations';
import markUrl from '../assets/images/brand/nexmax-mark.png?h=256&format=webp';

const COUNT = APP_SHOWCASE.length;
const smoothstep = (x) => {
    const c = Math.min(Math.max(x, 0), 1);
    return c * c * (3 - 2 * c);
};

// The phone in the "App development" section. The section is tall and its
// content sticky; scrolling through it walks through the apps. Between two
// apps the phone does a full turn and swaps the screen while its back faces
// the viewer, so the change is never seen happening.
const AppPhone = ({ onReady }) => {
    const group = useRef(null);
    const screen = useRef(null);
    const shown = useRef(-1);
    const textures = useTexture(APP_SHOWCASE.map((app) => app.screenUrl));
    const mark = useTexture(markUrl);
    const gl = useThree((state) => state.gl);
    const uploadQueue = useRef([]);

    useEffect(() => {
        [...textures, mark].forEach((texture) => {
            texture.colorSpace = SRGBColorSpace;
            texture.anisotropy = 16;
        });
        // Upload one screen per frame ahead of time, not all of them the
        // moment the section scrolls into view.
        uploadQueue.current = [...textures, mark];
        onReady?.();
    }, [textures, mark, onReady]);

    useFrame((state, delta) => {
        if (uploadQueue.current.length) gl.initTexture(uploadQueue.current.shift());

        const phone = group.current;
        const section = document.querySelector('.apps-showcase');
        const stage = document.querySelector('.apps-showcase__stage');
        if (!phone || !section || !stage) return;

        const vh = window.innerHeight;
        const sectionRect = section.getBoundingClientRect();
        const near = sectionRect.bottom > -vh * 0.2 && sectionRect.top < vh * 1.2;
        phone.visible = near;
        if (!near) return;

        // 0..1 across the sticky part of the section.
        const progress = Math.min(Math.max(-sectionRect.top / Math.max(sectionRect.height - vh, 1), 0), 0.9999);
        const total = progress * COUNT;
        const index = Math.floor(total);
        const within = total - index;
        const spin = index < COUNT - 1 ? smoothstep((within - 0.68) / 0.3) * Math.PI * 2 : 0;
        const nextShown = Math.min(index + (spin > Math.PI ? 1 : 0), COUNT - 1);
        if (nextShown !== shown.current && screen.current?.material) {
            shown.current = nextShown;
            screen.current.material.map = textures[nextShown];
        }

        // Centred on the stage element, sized to its height.
        const rect = stage.getBoundingClientRect();
        const vp = state.viewport.getCurrentViewport(state.camera, [0, 0, 0]);
        const wpp = vp.height / vh;
        const scale = (rect.height * wpp * 0.82) / PHONE.height;
        easing.damp3(phone.scale, [scale, scale, scale], 0.2, delta);
        phone.position.set(
            (rect.left + rect.width / 2 - window.innerWidth / 2) * wpp,
            -(rect.top + rect.height / 2 - vh / 2) * wpp,
            0,
        );

        const sway = Math.sin(within * Math.PI) * 0.22;
        easing.dampE(phone.rotation, [
            0.05 - state.pointer.y * 0.12,
            -0.32 + sway + spin + state.pointer.x * 0.25,
            -0.04,
        ], 0.18, delta);
    });

    return (
        <group ref={group} visible={false} scale={0.0001}>
            <Float speed={1.4} rotationIntensity={0.15} floatIntensity={0.4}>
                <RoundedBox args={[PHONE.width, PHONE.height, PHONE.depth]} radius={PHONE.radius} smoothness={6}>
                    <meshStandardMaterial color="#17171c" metalness={0.85} roughness={0.28} />
                </RoundedBox>
                <Image
                    ref={screen}
                    texture={textures[0]}
                    scale={[PHONE.screenWidth, PHONE.screenHeight]}
                    radius={0.1}
                    position-z={PHONE.depth / 2 + 0.002}
                    transparent
                    toneMapped={false}
                />
                {/* Back: camera bump and the Nexmax mark. */}
                <RoundedBox args={[0.34, 0.34, 0.03]} radius={0.08} smoothness={4} position={[-0.26, 0.78, -PHONE.depth / 2 - 0.012]}>
                    <meshStandardMaterial color="#101014" metalness={0.9} roughness={0.2} />
                </RoundedBox>
                <Image
                    texture={mark}
                    scale={[0.36, 0.28]}
                    position={[0, 0, -PHONE.depth / 2 - 0.003]}
                    rotation-y={Math.PI}
                    transparent
                    toneMapped={false}
                />
            </Float>
        </group>
    );
};

export default AppPhone;
