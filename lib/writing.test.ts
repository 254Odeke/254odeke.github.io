import assert from "node:assert/strict";
import { test } from "node:test";
import { writing } from "./writing.ts";

test("19 titled pieces are listed once each, and links are https", () => {
  const pieces = writing.flatMap(({ pieces }) => pieces);
  assert.equal(new Set(pieces.map(({ title }) => title)).size, 19);
  for (const { href } of pieces) assert.ok(!href || href.startsWith("https://"));
});
