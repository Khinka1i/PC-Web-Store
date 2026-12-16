import type { CategoryId } from "./types";

/**
 * Free-to-use photos from Pexels (https://www.pexels.com/license/).
 * Each number is a Pexels photo id; a string is a file in /public.
 */
type Photo = number | string;

/** Category tiles and banners: these represent a category, not one product. */
const COVERS: Record<CategoryId, number> = {
  cpu: 32300577,
  gpu: 35569902,
  motherboard: 37368175,
  ram: 33792054,
  storage: 11216304,
  psu: 33693709,
  case: 28190154,
  cooling: 33202773,
  "gaming-pc": 34301930,
  workstation: 13071304,
  "office-pc": 36065601,
  monitor: 777001,
  keyboard: 9020272,
  mouse: 33475288,
  headset: 7858756,
  webcam: 16547328,
};

/**
 * Product photos. `any` may only hold photos with no readable brand or model name.
 * A photo that shows a name goes in `only`, behind a pattern the product name must match.
 */
const POOLS: Record<CategoryId, { any: Photo[]; only?: [RegExp, Photo[]][] }> = {
  cpu: { any: [37113175, 6636463], only: [[/^Intel/, [37368174, 37113175, 6636463]]] },
  gpu: {
    any: [7859350],
    only: [
      [/^Gigabyte/, [6974258, 34590949]],
      [/^Zotac/, [6704947, 6704941]],
      [/GeForce RTX/, [34552796]],
      [/Radeon/, [38388050]],
    ],
  },
  motherboard: { any: [37368175, 37368174] },
  ram: { any: ["/photos/ram-modules.jpg"], only: [[/T-Force Delta/, [33384161, 31993524]]] },
  storage: {
    any: ["/photos/nvme-ssd.jpg"],
    only: [
      [/^Samsung.*SATA/, [11216304]],
      [/HDD/, [18734876, 19599849, 32920312]],
    ],
  },
  psu: { any: [33174696], only: [[/^be quiet!/, [11708856]]] },
  case: {
    any: [28190154, 33797587, 28190155],
    only: [
      [/^Lian Li/, [33693783]],
      [/^NZXT/, [22679829, 34552792]],
      [/^Corsair/, [15685975]],
    ],
  },
  cooling: {
    any: [31665486, 3520693],
    only: [
      [/^Arctic Liquid/, [32991895]],
      [/Kraken|iCUE|Galahad/, [33798617]],
    ],
  },
  "gaming-pc": {
    any: [34301930, 34301928, 34301922],
    only: [
      [/RTX/, [40566345, 38181602, 34301930, 34301928]],
      [/RX/, [38388050, 38388049, 34956924]],
    ],
  },
  workstation: { any: [13071304, 6804098] },
  "office-pc": { any: [6804098, 6804606], only: [[/Mini PC/, [36065601]]] },
  monitor: { any: [777001, 33888375, 7862493, 1038916, 30469973] },
  keyboard: { any: [9020272, 34877295, 35504606], only: [[/^Keychron/, [12561283]]] },
  mouse: {
    any: [33475288, 18441494, 6073700],
    only: [
      [/MX Master/, [13870516, 6932748, 13870518]],
      [/^Razer/, [37958688]],
    ],
  },
  headset: { any: [7858756, 7658188, 18441497], only: [[/^Logitech/, [18966448]]] },
  webcam: { any: [16547328], only: [[/^Logitech/, [7172701]]] },
};

export const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;

/** Up to three photos for the n-th product of a category: name-matched ones if any exist, else neutral ones. */
export function imagesFor(category: CategoryId, name: string, n: number): string[] {
  const { any, only = [] } = POOLS[category];
  const matched = only.filter(([pattern]) => pattern.test(name)).flatMap(([, photos]) => photos);
  const pool = matched.length ? matched : any;
  return pool.slice(0, 3).map((_, k) => {
    const photo = pool[(n + k) % pool.length];
    return typeof photo === "number" ? pexels(photo) : photo;
  });
}

export const categoryImage = (category: CategoryId) => pexels(COVERS[category]);

export const HERO = {
  main: pexels(30469973),
  prebuilt: pexels(34301930),
  components: pexels(35569902),
  accessories: pexels(32755764),
  build: pexels(38388050),
};
