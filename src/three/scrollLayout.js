// Measures the home page anchors the 3D objects travel between, and turns the
// current scroll position into the station progress `t` (see stations.js).
// Measurements are cached and refreshed on resize/layout change; per-frame
// work is just arithmetic on window.scrollY.

const smoothstep = (x) => {
    const c = Number.isFinite(x) ? Math.min(Math.max(x, 0), 1) : 0;
    return c * c * (3 - 2 * c);
};

export function createScrollLayout() {
    const layout = {
        // Hero stage box in page coordinates (CSS px).
        stage: { cx: 0, cy: 0, width: 1 },
        heroHeight: 1,
        driftEnd: 1e9,        // page Y where objects start leaving
        exitEnd: 1e9 + 1,     // page Y where they are gone
        viewportH: 1,
        viewportW: 1,
    };

    const measure = () => {
        const scrollY = window.scrollY;
        layout.viewportH = window.innerHeight;
        layout.viewportW = window.innerWidth;

        const stage = document.querySelector('.home-hero__stage');
        if (stage) {
            const r = stage.getBoundingClientRect();
            layout.stage = { cx: r.left + r.width / 2, cy: r.top + scrollY + r.height / 2, width: r.width };
        }
        const hero = document.querySelector('.home-hero');
        if (hero) layout.heroHeight = hero.offsetHeight;

        // Objects leave as the stats band rises into view.
        const stats = document.querySelector('.stats');
        if (stats) {
            const top = stats.getBoundingClientRect().top + scrollY;
            layout.driftEnd = top - layout.viewportH;
            layout.exitEnd = top - layout.viewportH * 0.35;
        }
    };

    // 0 at the top, 1 once the hero has scrolled away, 2 once the stats band is in.
    // Always finite: a NaN here would poison the damped object positions for good.
    const progress = (scrollY = window.scrollY) => {
        const toDrift = smoothstep(scrollY / Math.max(layout.heroHeight * 0.85, 1));
        const toExit = smoothstep((scrollY - layout.driftEnd) / Math.max(layout.exitEnd - layout.driftEnd, 1));
        const t = toDrift + toExit;
        return Number.isFinite(t) ? t : 0;
    };

    measure(); // the page is already rendered when the scene mounts
    return { layout, measure, progress };
}
