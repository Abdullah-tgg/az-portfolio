// Shared state between the showcase section (DOM: drag, buttons, modal) and
// the 3D ring (inside the canvas). Plain mutable values for per-frame input,
// plus a tiny event channel for the few things React needs to hear about.

export const ringInput = {
    // Rotation the visitor has added (radians), on top of the scroll-driven turn.
    target: 0,
    // True while (or right after) a drag moved more than a few pixels, so the
    // pointer-up isn't mistaken for a click on a cover.
    dragged: false,
    // Index of the cover currently facing the viewer.
    front: 0,
};

const channel = new EventTarget();

// 'open'  -> detail: index of the cover to open
// 'front' -> detail: index of the cover now facing the viewer
// 'step'  -> detail: +1 / -1, turn the ring by one cover
// 'ready' -> the ring's textures are loaded and it is on screen
export const ringEvents = {
    emit: (type, detail) => channel.dispatchEvent(new CustomEvent(type, { detail })),
    on: (type, handler) => {
        const listener = (event) => handler(event.detail);
        channel.addEventListener(type, listener);
        return () => channel.removeEventListener(type, listener);
    },
};
