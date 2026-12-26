import assert from "node:assert/strict";
import { test } from "node:test";
import { cloths, weave } from "./kanga.ts";

test("a message always gives the same pattern, whatever its case or spacing", () => {
  const pattern = (message: string) => ({ ...weave(message), saying: "" });
  assert.deepEqual(pattern("Clean Water for All"), pattern("  clean   WATER for all "));
});

test("different messages give varied cloths", () => {
  const messages = Array.from({ length: 200 }, (_, i) => `Message ${i}`);
  const seen = new Set(messages.map((message) => JSON.stringify({ ...weave(message), saying: "" })));
  assert.ok(seen.size > 100, `only ${seen.size} different cloths`);
});

test("any text gives a complete cloth", () => {
  for (const message of ["", "🦁", "<script>", "ñ".repeat(500)]) {
    const cloth = weave(message);
    assert.ok(cloth.motif && cloth.trim && cloth.colours.length === 4);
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
