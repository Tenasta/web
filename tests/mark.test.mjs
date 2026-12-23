import assert from "node:assert/strict";
import test from "node:test";
import { openingOrbit, studioMark } from "../app/(site)/mark.mjs";

test("the hero plays once and signals the end of its glint", () => {
  const motion = studioMark();
  assert.doesNotMatch(motion, /indefinite|ID-/);
  assert.equal(motion.match(/data-finish/g)?.length, 1);
  assert.match(motion, /data-finish="" begin="4.55s" dur="1.45s"/);
});

test("the reduced-motion mark keeps the same outline and bevel without animation", () => {
  const still = studioMark(false);
  assert.doesNotMatch(still, /<animate|ID-/);
  assert.match(still, /href="#hero-t"/);
  assert.match(still, /fill="url\(#hero-blue\)"/);
  assert.match(still, /fill="url\(#hero-side\)"/);
  assert.ok(still.length < 10000);
});

test("the waiting orbit matches the first animated frame, including depth", () => {
  const opening = openingOrbit();
  assert.doesNotMatch(opening, /<animate|<use|hero-|ID-/);
  const paths = (svg) =>
    Array.from(svg.matchAll(/<path d="([^"]+)"/g), (match) => match[1]);
  const motion = studioMark();
  const still = paths(opening);
  const pathsInMotion = paths(motion);
  // 312 edges followed by the two sets of vertex highlights.
  assert.equal(still.length, 314);
  assert.ok(still.every((d, i) => d === pathsInMotion[i]));
  const opacity = Array.from(
    opening.matchAll(/<path [^>]*opacity="([^"]+)"/g),
    (m) => m[1]
  );
  const animated = Array.from(
    motion.matchAll(
      /<path [^>]+><animate [^>]+><animate attributeName="opacity" values="([^;]+);/g
    ),
    (m) => m[1]
  );
  assert.equal(opacity.length, 312);
  assert.deepEqual(opacity, animated);
});
