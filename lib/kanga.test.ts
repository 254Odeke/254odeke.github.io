import assert from "node:assert/strict";
import { test } from "node:test";
import { cloths, weaveFromName } from "./kanga.ts";

test("a name always gives the same cloth, whatever its case or spacing", () => {
  assert.deepEqual(weaveFromName("Achieng Otieno"), weaveFromName("  achieng   OTIENO "));
});

test("different names give varied cloths", () => {
  const names = Array.from({ length: 200 }, (_, i) => `Visitor ${i}`);
  const seen = new Set(names.map((name) => JSON.stringify(weaveFromName(name))));
  assert.ok(seen.size > 150, `only ${seen.size} different cloths`);
});

test("any text gives a complete cloth", () => {
  for (const name of ["", "🦁", "<script>", "ñ".repeat(500)]) {
    const cloth = weaveFromName(name);
    assert.ok(cloth.saying && cloth.meaning && cloth.motif && cloth.trim && cloth.colours.length === 4);
  }
});

test("the saying is readable on every cloth", () => {
  const luminance = (hex: string) => {
    const [r, g, b] = [1, 3, 5].map((i) => {
      const c = parseInt(hex.slice(i, i + 2), 16) / 255;
      return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  for (const { colours } of Object.values(cloths))
    assert.ok((luminance("#fff6e6") + 0.05) / (luminance(colours[0]) + 0.05) >= 4.5, colours[0]);
});
