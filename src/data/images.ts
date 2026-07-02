/**
 * Central image registry.
 * Swap any id here (or point to a CMS/Supabase Storage URL) without touching components.
 */
export function unsplash(id: string, width = 1600, quality = 80): string {
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${width}&q=${quality}`;
}

/** Real local product photo, served from /public/images/produtos/<folder>/<file>. */
export function productImage(folder: string, file: string): string {
  return `/images/produtos/${folder}/${file}`;
}

/** Accepts either an Unsplash photo id or an already-resolved local path (starting with "/"). */
export function resolveImage(idOrPath: string, width = 1600, quality = 80): string {
  if (idOrPath.startsWith("/")) return idOrPath;
  return unsplash(idOrPath, width, quality);
}

export const IMG = {
  heroParasail: "1643004867757-cfd1eafd007b",
  heroKiteHandle: "1643004868439-64c7c8696187",
  heroKiteGroup: "1643240260139-d27d5a899d13",

  catKites: "1611517533081-a74f3d409ce9",
  catBoards: "1505937059382-aab581fd88c8",
  catVests: "1597204713450-10de2cafb8f1",
  catHarness: "1607537826539-0eb279b56804",
  catBars: "1627068477565-3a66d5f76d5e",
  catClothing: "1580331522941-58d0812c6d81",
  catAccessories: "1601869959642-58e1ff8d81a3",
  catLessons: "1516370873344-fb7c61054fa9",

  featuredDark: "1762549957454-d5551dfe2f44",

  boardFoilOrange: "1775326557280-1f2ba1315ba5",
  boardFoilPair: "1775317813708-70ed6bf0e11f",
  wingPink: "1774812473687-6807c548dba0",
  wingTurquoise: "1777897161531-5fdeec1e9a4c",
  wingRed: "1760506067710-c740a40c23ea",

  kitesurfWoman: "1611517533081-a74f3d409ce9",
  kitesurfSurfer: "1607537825952-48c2142007ae",
  kiteboarderVertical: "1778883038166-4df57eac871a",
  kiteSunsetHold: "1754755624072-7aeaec416e5f",

  tripCoast: "1781991028954-43466ebac1d3",
  consultBeach: "1643004863943-0dd999f88b4f",
  waveTexture: "1616141893496-fbc65370493e",
  sunsetSurfer: "1513569143478-b38b2c0ef97f",
  lifestyleWalk: "1516370873344-fb7c61054fa9",
} as const;
