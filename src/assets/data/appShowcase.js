// The apps for the home page "App development" section, each with the screen
// shown on the phone (a content screen rather than the splash).
import apps from './mobile-apps.json';
import { resolveScreen } from '../imageMap.js';

const FEATURED_SCREEN = {
    'loadme-driver': 'ld1.png',
    nsuna: 'n2.png',
    souqna: 's3.png',
    'pizzeria-limone': 'p2.png',
    betsie: 'b2.png',
    gymproja: 'g2.png',
    'sav-e': 'sv-vlogs.png',
};

export const APP_SHOWCASE = apps.map((app) => ({
    ...app,
    live: Boolean(app.links?.appStore || app.links?.playStore),
    screenUrl: resolveScreen(FEATURED_SCREEN[app.id] ?? app.images?.[1] ?? app.images?.[0]),
}));
