import assert from "node:assert/strict";
import { test } from "node:test";
import { airMass, luminance, skyColour } from "./sky.ts";

test("air mass is 1 overhead and about 38 at the horizon", () => {
  assert.ok(Math.abs(airMass(90) - 1) < 0.001);
  assert.ok(Math.abs(airMass(0) - 38) < 1);
});

test("the sky is blue at noon and red at the horizon when the sun is low", () => {
  const [r, g, b] = skyColour(70, 80);
  assert.ok(b > g && g > r);
  const [lowR, lowG, lowB] = skyColour(1, 3);
  assert.ok(lowR > lowG && lowG > lowB);
  const [highR, , highB] = skyColour(70, 3);
  assert.ok(highB > highR, "overhead stays blue at sunset");
});

test("dark text keeps 4.5:1 contrast at every sun height", () => {
  const ink = luminance([0x0b, 0x2a, 0x3f].map((c) => ((c / 255 + 0.055) / 1.055) ** 2.4) as [number, number, number]);
  for (let sun = 2; sun <= 90; sun++)
    for (let view = 1; view <= 70; view++)
      assert.ok((luminance(skyColour(view, sun)) + 0.05) / (ink + 0.05) >= 4.5, `sun ${sun}, view ${view}`);
});
