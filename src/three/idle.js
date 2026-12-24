// Run `callback` when the browser has a quiet moment (or after `timeout` ms).
// Returns a cancel function.
export function whenIdle(callback, timeout = 2500) {
    if ('requestIdleCallback' in window) {
        const id = requestIdleCallback(callback, { timeout });
        return () => cancelIdleCallback(id);
    }
    const id = setTimeout(callback, 600);
    return () => clearTimeout(id);
}
