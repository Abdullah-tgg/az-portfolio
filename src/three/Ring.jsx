import { useEffect, useMemo, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Image, useTexture } from '@react-three/drei';
import { MeshStandardMaterial, SRGBColorSpace } from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { easing } from 'maath';
import { SHOWCASE } from '../assets/data/showcase.js';
import { resolveImage } from '../assets/imageMap.js';
import { CARD_ASPECT } from './stations';
import { ringInput, ringEvents } from './ringInput';

const COUNT = SHOWCASE.length;
const STEP = (Math.PI * 2) / COUNT;
const RADIUS = (COUNT * 1.14) / (Math.PI * 2); // cards 1 wide with a 14% gap

const setCursor = (value) => { document.body.style.cursor = value; };

const sharpen = (texture) => {
    texture.colorSpace = SRGBColorSpace;
    texture.anisotropy = 16;
};

// One cover on the ring: the mockup photo on a thin dark slab. All 30 slabs
// share one geometry and material (building 30 rounded boxes at once caused
// a visible hitch).
const Cover = ({ index, url, register, hoveredRef, slab }) => {
    // Covers turn away from the viewer: anisotropic filtering keeps them crisp at an angle.
    const texture = useTexture(url, sharpen);
    return (
    <group ref={(node) => register(index, node)}>
        <mesh geometry={slab.geometry} material={slab.material} position-z={-0.022} />
        <Image
            texture={texture}
            scale={[1, CARD_ASPECT]}
            radius={0.04}
            transparent
            toneMapped={false}
            onPointerOver={(event) => { event.stopPropagation(); hoveredRef.current = index; setCursor('pointer'); }}
            onPointerOut={() => { if (hoveredRef.current === index) hoveredRef.current = -1; setCursor(''); }}
            onClick={(event) => {
                event.stopPropagation();
                if (!ringInput.dragged) ringEvents.emit('open', index);
            }}
        />
    </group>
    );
};

// All 30 ebook + KDP designs on a ring that lives over the showcase section.
// Scrolling past the section turns it half a revolution; dragging and the
// arrow buttons add to that. The cover facing the viewer is reported back so
// the section can caption it.
const Ring = ({ onReady }) => {
    const group = useRef(null);
    const covers = useRef([]);
    const hovered = useRef(-1);
    const userAngle = useRef({ value: 0 });
    const uploadQueue = useRef(null);
    const gl = useThree((state) => state.gl);

    const slab = useMemo(() => ({
        geometry: new RoundedBoxGeometry(1.03, CARD_ASPECT + 0.03, 0.035, 2, 0.03),
        material: new MeshStandardMaterial({ color: '#1d1d24', roughness: 0.5, metalness: 0.3 }),
    }), []);
    useEffect(() => () => { slab.geometry.dispose(); slab.material.dispose(); }, [slab]);

    const register = (index, node) => { covers.current[index] = node; };

    useEffect(() => { onReady?.(); }, [onReady]);

    // Send the cover textures to the GPU one per frame while the ring is still
    // off screen, instead of all 30 in the frame it first appears.
    useEffect(() => {
        uploadQueue.current = covers.current
            .map((cover) => cover?.children[1]?.material?.map)
            .filter(Boolean);
    }, []);

    // Arrow buttons: turn exactly one cover.
    useEffect(() => ringEvents.on('step', (direction) => { ringInput.target -= direction * STEP; }), []);

    useFrame((state, delta) => {
        if (uploadQueue.current?.length) gl.initTexture(uploadQueue.current.shift());

        const ring = group.current;
        const stage = document.querySelector('.ring__stage');
        if (!ring || !stage) return;

        const rect = stage.getBoundingClientRect();
        const vh = window.innerHeight;
        ring.visible = rect.bottom > -vh * 0.25 && rect.top < vh * 1.25;
        if (!ring.visible) return;

        // Centred on the stage element. The ring is wider than the screen so the
        // front covers are big and the sides sweep off the edges.
        const vp = state.viewport.getCurrentViewport(state.camera, [0, 0, 0]);
        const wpp = vp.height / vh;
        const scale = (window.innerWidth * wpp * 1.5) / (2 * RADIUS);
        ring.scale.setScalar(scale);
        const z = -RADIUS * scale * 0.82; // front covers end up just in front of z = 0
        const y = -(rect.top + rect.height / 2 - vh / 2) * wpp;
        ring.position.set((rect.left + rect.width / 2 - window.innerWidth / 2) * wpp, y, z);
        // Tilt the ring to face the camera wherever it sits on screen (so it never
        // reads as a flat band seen from above), plus a slight look-down and the pointer.
        const facingCamera = Math.atan2(y, state.camera.position.z - z);
        easing.damp(ring.rotation, 'x', facingCamera + 0.06 - state.pointer.y * 0.05, 0.25, delta);

        // Half a turn across the time the section is on screen, plus the visitor's input.
        const progress = Math.min(Math.max((vh - rect.top) / (vh + rect.height), 0), 1);
        easing.damp(userAngle.current, 'value', ringInput.target, 0.35, delta);
        const total = -progress * Math.PI + userAngle.current.value;

        covers.current.forEach((cover, i) => {
            if (!cover) return;
            const theta = i * STEP + total;
            const facing = (Math.cos(theta) + 1) / 2; // 1 = front, 0 = back
            const lift = hovered.current === i ? 0.45 : 0;
            const radius = RADIUS + lift;
            easing.damp3(cover.position, [Math.sin(theta) * radius, 0, Math.cos(theta) * radius], 0.15, delta);
            cover.rotation.y = theta;
            easing.damp3(cover.scale, hovered.current === i ? [1.08, 1.08, 1.08] : [1, 1, 1], 0.15, delta);

            // Covers dim and desaturate as they turn away.
            const image = cover.children[1];
            if (image?.material) {
                image.material.color.setScalar(0.22 + 0.78 * facing ** 1.5);
                image.material.grayscale = (1 - facing) * 0.7;
            }
        });

        const front = ((Math.round(-total / STEP) % COUNT) + COUNT) % COUNT;
        if (front !== ringInput.front) {
            ringInput.front = front;
            ringEvents.emit('front', front);
        }
    });

    return (
        <group ref={group} visible={false}>
            {SHOWCASE.map((item, i) => (
                <Cover
                    key={item.key}
                    index={i}
                    url={resolveImage(item.images[0], 'thumb')}
                    register={register}
                    hoveredRef={hovered}
                    slab={slab}
                />
            ))}
        </group>
    );
};

export default Ring;
