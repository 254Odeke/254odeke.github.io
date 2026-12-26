export type Motif = "tree" | "shield" | "microphone" | "basket" | "orbit" | "cashew" | "balance" | "weave" | "petals";

export type Cloth = {
  saying: string;
  meaning?: string;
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
const CLAY = "#a83c0c";
const NIGHT = "#17366d";

export const cloths = {
  community: { saying: "Umoja ni Nguvu", meaning: "Unity Is Strength", motif: "tree", trim: "petals", colours: [GREEN, SKY, INK, YELLOW] },
  justice: { saying: "Haki Iwe Ngao", meaning: "Justice Be Our Shield", motif: "shield", trim: "balance", colours: [INK, CREAM, RED, INK] },
  art: { saying: "Sanaa ni Sauti", meaning: "Art Is a Voice", motif: "microphone", trim: "cashew", colours: [RED, YELLOW, INK, RED] },
  technology: { saying: "Penye Nia Pana Njia", meaning: "Where There Is a Will, There Is a Way", motif: "basket", trim: "weave", colours: [CLAY, CREAM, INK, SKY] },
  science: { saying: "Elimu Haina Mwisho", meaning: "Learning Has No End", motif: "orbit", trim: "petals", colours: [NIGHT, SKY, NIGHT, YELLOW] },
} satisfies Record<string, Cloth>;

const MOTIFS: Motif[] = ["tree", "shield", "microphone", "basket", "orbit", "cashew"];
const TRIMS: Motif[] = ["petals", "balance", "cashew", "weave"];

const PALETTES: Cloth["colours"][] = [
  ...Object.values(cloths).map((cloth) => cloth.colours),
  [NIGHT, YELLOW, NIGHT, RED],
  [GREEN, CREAM, GREEN, YELLOW],
  [RED, SKY, INK, CREAM],
];

/** Prints a message on a cloth. The same words always give the same pattern, whatever their case or spacing. */
export function weave(message: string): Cloth {
  const saying = message.trim().replace(/\s+/g, " ");
  let hash = 0x811c9dc5; // FNV-1a
  for (const char of saying.toLowerCase()) {
    hash = Math.imul(hash ^ char.codePointAt(0)!, 0x01000193) >>> 0;
  }
  const pick = <T,>(items: T[]): T => {
    hash = Math.imul(hash ^ (hash >>> 15), 0x2c1b3c6d) >>> 0;
    hash = (hash ^ (hash >>> 12)) >>> 0;
    return items[hash % items.length];
  };
  return { saying, motif: pick(MOTIFS), trim: pick(TRIMS), colours: pick(PALETTES) };
}
