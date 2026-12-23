// Decides whether this visitor gets the WebGL scene or the CSS collage.
// The 3D layer is a desktop/tablet-landscape treat: on narrow screens the hero
// stacks vertically and floating objects would sit on top of the copy.

export const MIN_3D_WIDTH = 900;

const supportsWebGL2 = () => {
    try {
        const canvas = document.createElement('canvas');
        const gl = canvas.getContext('webgl2');
        const ok = Boolean(gl);
        gl?.getExtension('WEBGL_lose_context')?.loseContext();
        return ok;
    } catch {
        return false;
    }
};

export function canUse3D() {
    if (typeof window === 'undefined') return false;
    if (window.innerWidth < MIN_3D_WIDTH) return false;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false;
    if ((navigator.hardwareConcurrency ?? 8) < 4) return false;
    if ((navigator.deviceMemory ?? 8) < 4) return false;
    if (navigator.connection?.saveData) return false;
    return supportsWebGL2();
}
