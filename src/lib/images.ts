import type { CategoryId } from "./types";

/**
 * Free-to-use photos from Pexels (https://www.pexels.com/license/).
 * Each number is a Pexels photo id; products in a category rotate through its pool.
 */
const POOLS: Record<CategoryId, number[]> = {
  cpu: [32300577, 33829026, 31665489, 24181861, 30083229, 11272008, 33798628, 6636463],
  gpu: [35569902, 34590948, 18338417, 34552796, 35569901, 6704936, 4573596, 6704938, 6974258, 6704945],
  motherboard: [37368175, 37368174, 28675583, 40615885, 1432669, 8108723],
  ram: [33792054, 31993524, 2582928, 19716297, 28657061, 23941163, 6636474],
  storage: [11216304, 35984425, 28666524, 5222605, 33792050, 2942361, 5335964],
  psu: [33693709, 28948224, 11708856, 33174696, 33173003, 32710071, 29185662, 35147159],
  case: [28190154, 33890756, 33693783, 15685975, 34552792, 33797587, 28190155, 34190203],
  cooling: [33202773, 33402741, 11047218, 31665486, 33547694, 33384207, 33402709, 33402762, 15860738],
  "gaming-pc": [34301930, 38181602, 34301928, 38388050, 34956924, 40566345, 34301922, 38388049],
  workstation: [13071304, 34728839, 6804606, 6804098],
  "office-pc": [13617745, 3521937, 6804606],
  monitor: [777001, 28993053, 33888375, 7862493, 1038916, 18966439, 30469971, 30469973],
  keyboard: [9020272, 18337017, 32755764, 35504606, 38094551, 34877295, 32755758, 12561283],
  mouse: [1486294, 2115256, 37958688, 1644557, 7915503, 33845371],
  headset: [7858756, 18966448, 9742608, 28993064, 10670819],
  webcam: [16547328, 40094748, 7172701, 17112932],
};

export const pexels = (id: number) => `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg`;

/** Gallery for the n-th product of a category: a primary photo plus two more from the pool. */
export function imagesFor(category: CategoryId, n: number): string[] {
  const pool = POOLS[category];
  return [0, 1, 2].map((k) => pexels(pool[(n + k * 3) % pool.length])).filter((v, i, a) => a.indexOf(v) === i);
}

export const categoryImage = (category: CategoryId) => pexels(POOLS[category][0]);

export const HERO = {
  main: pexels(30469973),
  prebuilt: pexels(34301930),
  components: pexels(35569902),
  accessories: pexels(32755764),
  build: pexels(38388050),
};

export const ALL_POOLS = POOLS;
