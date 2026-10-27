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

/** Intro portrait: momos held up against the valley. */
export const heroPhoto = photo(
  "photo-12.jpg",
  1092,
  1600,
  "Momos held up against the valley at The Click Eatery",
);

/** The day journey — morning, afternoon, evening. */
export const dayPhotos = {
  morning: photo(
    "photo-12.jpg",
    1092,
    1600,
    "Momos against the valley",
  ),
  afternoon: photo(
    "photo-09.jpg",
    1578,
    1600,
    "Lunch laid out on the long table",
  ),
  evening: photo(
    "photo-02.jpg",
    1032,
    1600,
    "Mist at the windows",
  ),
} as const;

/** Menu photography keyed by menu category slug (fallback panel otherwise). */
export const categoryPhotos: Record<string, EateryPhoto> = {
  momos: photo(
    "photo-12.jpg",
    1092,
    1600,
    "Momos against the valley",
  ),
  "noodles-fried-rice": photo(
    "photo-10.jpg",
    1222,
    1600,
    "Chow mein tossed in house sauce",
  ),
  "protein-gravy": photo(
    "photo-06.jpg",
    1186,
    1600,
    "Chilli chicken in a skillet",
  ),
};

/** Marigolds in bloom outside the eatery — also the shop page's ambient backdrop. */
export const marigoldPhoto = photo(
  "photo-11.jpg",
  900,
  1600,
  "Marigolds by the deck",
);

/** Ambience gallery — interiors, details, the building, the view. */
export const galleryPhotos: EateryPhoto[] = [
  photo(
    "photo-01.jpg",
    920,
    1600,
    "Wooden tables in the dining hall",
  ),
  photo(
    "photo-07.jpg",
    900,
    1600,
    "Skillet and momos on the table",
  ),
  photo(
    "photo-04.jpg",
    846,
    1600,
    "Weathered table wood",
  ),
  photo(
    "photo-03.jpg",
    952,
    1600,
    "The eatery above the clouds",
  ),
  photo(
    "photo-10.jpg",
    1222,
    1600,
    "Chow mein tossed in house sauce",
  ),
  marigoldPhoto,
];

/** Lazy background clips (web re-encodes in /web; posters extracted from originals). */
export const featureClip = clip(
  "clip-02.mp4",
  "clip-02.jpg",
  540,
  960,
  "The valley seen from a table at The Click Eatery",
);

/** Portrait pair — the deck at sunset and a plate from the kitchen. */
export const beautyClips: EateryClip[] = [
  clip(
    "clip-03.mp4",
    "clip-03.jpg",
    480,
    768,
    "Sunset from the eatery deck",
  ),
  clip(
    "clip-01.mp4",
    "clip-01.jpg",
    540,
    960,
    "Biryani served at The Click Eatery",
  ),
];

export const wideClip = clip(
  "clip-06.mp4",
  "clip-06.jpg",
  960,
  540,
  "Marigolds in bloom outside The Click Eatery",
);
