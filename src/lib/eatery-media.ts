/**
 * Media manifest for The Click Eatery page.
 *
 * Files live in /public/clickeatery (photos and clips uploaded by the owner;
 * posters extracted from the clips with ffmpeg). Dimensions are probed from
 * the real files so layouts can reserve space without layout shift.
 */

export type EateryPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
};

export type EateryClip = {
  src: string;
  poster: string;
  width: number;
  height: number;
  alt: string;
};

const photo = (
  file: string,
  width: number,
  height: number,
  alt: string,
): EateryPhoto => ({
  src: `/clickeatery/${file}`,
  width,
  height,
  alt,
});

const clip = (
  file: string,
  posterFile: string,
  width: number,
  height: number,
  alt: string,
): EateryClip => ({
  src: `/clickeatery/web/${file}`,
  poster: `/clickeatery/posters/${posterFile}`,
  width,
  height,
  alt,
});

/** Full-screen intro: a steaming bowl from the kitchen, served against the light. */
export const heroPhoto = photo(
  "photo-08.jpg",
  1024,
  1600,
  "A steaming bowl of noodles from The Click Eatery kitchen",
);

/** The day journey — morning, afternoon, evening. */
export const dayPhotos = {
  morning: photo(
    "photo-12.jpg",
    1092,
    1600,
    "A plate of fresh momos with chutney held up against the valley view",
  ),
  afternoon: photo(
    "photo-09.jpg",
    1578,
    1600,
    "Clouds rolling through the valley seen from The Click Eatery",
  ),
  evening: photo(
    "photo-02.jpg",
    1032,
    1600,
    "Warm evening light through the eatery doorway",
  ),
} as const;

/** Menu photography keyed by menu category slug (fallback panel otherwise). */
export const categoryPhotos: Record<string, EateryPhoto> = {
  breakfast: photo(
    "photo-11.jpg",
    900,
    1600,
    "Hot parathas served with curd at The Click Eatery",
  ),
  maggi: photo(
    "photo-08.jpg",
    1024,
    1600,
    "A steaming bowl of noodles at The Click Eatery",
  ),
  momos: photo(
    "photo-12.jpg",
    1092,
    1600,
    "Fresh momos with chutney against the valley view",
  ),
  mains: photo(
    "photo-06.jpg",
    1186,
    1600,
    "A hot skillet dish served at The Click Eatery",
  ),
};

/** Ambience gallery — interiors, details, the building, the view. */
export const galleryPhotos: EateryPhoto[] = [
  photo(
    "photo-01.jpg",
    920,
    1600,
    "Wooden tables inside The Click Eatery",
  ),
  photo(
    "photo-07.jpg",
    900,
    1600,
    "The eatery frontage on the hill road",
  ),
  photo(
    "photo-04.jpg",
    846,
    1600,
    "Weathered table wood, close up",
  ),
  photo(
    "photo-03.jpg",
    952,
    1600,
    "The eatery building above the valley",
  ),
  photo(
    "photo-10.jpg",
    1222,
    1600,
    "The mountain view framed by the eatery window",
  ),
  photo(
    "photo-05.jpg",
    900,
    1600,
    "A quiet corner at The Click Eatery",
  ),
];

/** Lazy background clips (web re-encodes in /web; posters extracted from originals). */
export const featureClip = clip(
  "clip-01.mp4",
  "clip-01.jpg",
  540,
  960,
  "The valley moving outside The Click Eatery",
);

/** Portrait pair of scenic clips — the beauty of the place. */
export const beautyClips: EateryClip[] = [
  clip(
    "clip-02.mp4",
    "clip-02.jpg",
    540,
    960,
    "Scenery around The Click Eatery",
  ),
  clip(
    "clip-03.mp4",
    "clip-03.jpg",
    480,
    768,
    "Scenery around Shama, Bageshwar",
  ),
];

export const wideClip = clip(
  "clip-06.mp4",
  "clip-06.jpg",
  960,
  540,
  "A wide view of the hills around Shama",
);
