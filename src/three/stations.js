// Where each 3D object sits at each "station" along the home page scroll.
//
// Section text sits in the left column, so drifting objects on the left are
// pushed mostly off screen (only their edges peek in).
//
// Station 0 (hero) mirrors the CSS collage: positions are in units of the hero
// stage's width (u right, v up, from the stage centre), so the 3D objects land
// exactly where the collage cards were. Later stations are in fractions of the
// viewport (fx right, fy up, from the screen centre) because by then the
// objects float freely behind the content.
//
// `t` (the scroll progress) runs 0 -> 1 -> 2:
//   0  hero in view            -> objects sit in the hero
//   1  recent work / services  -> objects drift in the background
//   2  stats band and beyond   -> objects have flown away (scene stops)

const deg = (d) => (d * Math.PI) / 180;

export const OBJECTS = [
    {
        id: 'card-a',
        kind: 'card',
        image: 'exprealty-LeadMagnet.png',
        hero: { u: -0.24, v: 0.288, z: 0, width: 0.52, rot: [0, deg(6), deg(-7)] },
        drift: { fx: -0.62, fy: 0.26, z: -3.5, scale: 0.6, rot: [deg(10), deg(25), deg(-12)] },
        float: { speed: 1.4, rotation: 0.25, intensity: 0.6 },
        depth: 1.2,
    },
    {
        id: 'card-b',
        kind: 'card',
        image: 'BocciaforBeginners.png',
        hero: { u: 0.25, v: 0.352, z: -0.4, width: 0.46, rot: [0, deg(-8), deg(6)] },
        drift: { fx: 0.46, fy: 0.34, z: -4.5, scale: 0.6, rot: [deg(-8), deg(-30), deg(10)] },
        float: { speed: 1.1, rotation: 0.3, intensity: 0.5 },
        depth: 0.7,
    },
    {
        id: 'card-c',
        kind: 'card',
        image: 'PlannersforBallpallayaUniversity-mockup.png',
        hero: { u: -0.19, v: -0.275, z: 0.25, width: 0.5, rot: [0, deg(10), deg(4)] },
        drift: { fx: -0.6, fy: -0.4, z: -3, scale: 0.6, rot: [deg(12), deg(-20), deg(8)] },
        float: { speed: 1.6, rotation: 0.2, intensity: 0.7 },
        depth: 1.6,
    },
    {
        id: 'card-d',
        kind: 'card',
        image: 'Setthetoneebook.png',
        hero: { u: 0.29, v: -0.367, z: -0.15, width: 0.42, rot: [0, deg(-12), deg(-5)] },
        drift: { fx: 0.46, fy: -0.34, z: -4, scale: 0.6, rot: [deg(-10), deg(30), deg(-8)] },
        float: { speed: 1.2, rotation: 0.3, intensity: 0.5 },
        depth: 0.9,
    },
    {
        id: 'phone',
        kind: 'phone',
        screen: 'n2.png',
        hero: { u: 0.01, v: -0.036, z: 0.8, width: 0.28, rot: [deg(4), deg(-14), deg(-4)] },
        drift: { fx: 0.38, fy: -0.02, z: -2, scale: 0.75, rot: [deg(8), deg(-35), deg(6)] },
        float: { speed: 1.8, rotation: 0.35, intensity: 0.8 },
        depth: 1.4,
    },
];

// Scene units: a card is 1 wide and 0.75 tall (4:3 mockup photos);
// the phone body is 1 wide. Hero `width` scales them to the stage.
export const CARD_ASPECT = 0.75;
export const PHONE = {
    width: 1,
    height: 2.09,
    depth: 0.1,
    radius: 0.14,
    screenWidth: 0.9,
    screenHeight: 0.9 * (1712 / 780), // cropped mockup screen ratio
};
