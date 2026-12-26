export type Motif = "gathering" | "balance" | "cashew" | "weave" | "sun" | "petals";

export type Cloth = {
  saying: string;
  meaning: string;
  motif: Motif;
  trim: Motif;
  /** Border, field, motif, accent. The saying is printed in the border colour on cream. */
  colours: readonly [string, string, string, string];
};

const RED = "#b92f27";
const CREAM = "#fff6e6";
const INK = "#0b2a3f";
const SKY = "#87ceeb";
const YELLOW = "#f2b01e";
const GREEN = "#0f6b57";
const NIGHT = "#17366d";

export const cloths = {
  community: { saying: "Umoja ni nguvu", meaning: "Unity is strength", motif: "gathering", trim: "petals", colours: [RED, SKY, INK, CREAM] },
  justice: { saying: "Haki huinua taifa", meaning: "Justice lifts up a nation", motif: "balance", trim: "balance", colours: [INK, CREAM, INK, RED] },
  art: { saying: "Mcheza kwao hutunzwa", meaning: "Those who dance at home are rewarded", motif: "cashew", trim: "cashew", colours: [RED, YELLOW, RED, CREAM] },
  technology: { saying: "Penye nia pana njia", meaning: "Where there is a will, there is a way", motif: "weave", trim: "weave", colours: [GREEN, CREAM, GREEN, YELLOW] },
  science: { saying: "Elimu haina mwisho", meaning: "Learning has no end", motif: "sun", trim: "gathering", colours: [NIGHT, SKY, NIGHT, YELLOW] },
} satisfies Record<string, Cloth>;

const MOTIFS: Motif[] = ["gathering", "balance", "cashew", "weave", "sun", "petals"];

const SAYINGS = [
  ...Object.values(cloths).map(({ saying, meaning }) => ({ saying, meaning })),
  { saying: "Haba na haba hujaza kibaba", meaning: "Little by little fills the measure" },
  { saying: "Haraka haraka haina baraka", meaning: "Hurry, hurry has no blessing" },
  { saying: "Akiba haiozi", meaning: "Savings do not rot" },
];

const PALETTES: Cloth["colours"][] = [
  ...Object.values(cloths).map((cloth) => cloth.colours),
  [NIGHT, YELLOW, NIGHT, CREAM],
  [GREEN, SKY, GREEN, CREAM],
  [RED, CREAM, INK, SKY],
];

/** The same name always gives the same cloth. Case and spacing do not matter. */
export function weaveFromName(name: string): Cloth {
  let hash = 0x811c9dc5; // FNV-1a
  for (const char of name.trim().replace(/\s+/g, " ").toLowerCase()) {
    hash = Math.imul(hash ^ char.codePointAt(0)!, 0x01000193) >>> 0;
  }
  const pick = <T,>(items: T[]): T => {
    hash = Math.imul(hash ^ (hash >>> 15), 0x2c1b3c6d) >>> 0;
    hash = (hash ^ (hash >>> 12)) >>> 0;
    return items[hash % items.length];
  };
  return { ...pick(SAYINGS), motif: pick(MOTIFS), trim: pick(MOTIFS), colours: pick(PALETTES) };
}
