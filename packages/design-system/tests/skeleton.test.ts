import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { skeletonMeasures as measures } from "../source/components/skeleton-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare } from "./source-classes.ts";

const source = readFileSync(
  new URL("../source/components/skeleton.tsx", import.meta.url),
  "utf8",
);

// The classes the skeleton merges with those from outside, as the first argument of the merge.
const [, text = ""] = /classNames\(\s*"([^"]+)"/.exec(source) ?? [];
const classes = text.split(" ");

// The code of the file with its comments cut away.
const code = source.replaceAll(/^\s*\/\/.*$/gm, "");

test("the skeleton is a flat field in the ink at 10 percent, with the corner of a control", () => {
  assert.ok(classes.includes(`bg-ink/${keyForShare(measures.wash)}`));
  assert.ok(classes.includes("rounded-control"));
  assert.ok(!classes.includes("bg-muted"));
});

test("the skeleton has no size and no shape of its own: the caller gives them", () => {
  const sizes = classes.filter((name) =>
    /^(?:size|h|w|min-h|min-w|max-h|max-w|aspect|p[xytblr]?|m[xytblr]?)-/.test(
      name,
    ),
  );
  assert.deepEqual(sizes, []);
  assert.match(code, /\{\.\.\.props\}/);
});

test("classes from outside win over the skeleton's own", () => {
  assert.match(code, /classNames\(\s*"[^"]+",\s*className,?\s*\)/);
});

test("the skeleton pulses, and with reduced motion it stands still", () => {
  assert.ok(classes.includes("animate-pulse"));
  assert.ok(classes.includes("motion-reduce:animate-none"));
});

test("the skeleton is hidden from a screen reader and sets its slot", () => {
  assert.match(code, /data-slot="skeleton"/);
  assert.match(code, /aria-hidden="true"/);
});

test("the group is a status that says one word, which is loading unless a caller says more", () => {
  assert.match(code, /data-slot="skeleton-group"/);
  assert.match(code, /role="status"/);
  // A busy region may be held back until it is busy no more, and the group leaves before then.
  assert.doesNotMatch(code, /aria-busy/);
  assert.match(code, /label = "Loading"/);
  assert.match(code, /<span className="sr-only">\{label\}<\/span>/);
});

test("the props of the caller are spread last on the group, so a caller can add to it", () => {
  assert.match(
    code,
    /role="status"\s*className=\{className\}\s*\{\.\.\.props\}/,
  );
});

test("the skeleton has no shadow, no gradient and no animation but the pulse", () => {
  assert.ok(!/shadow|gradient|keyframes/.test(source));
  assert.ok(!/animate-(?!pulse|none)/.test(source));
});

test("the field is told from the ground in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const field = mixOnto(role("ink"), role("ground"), measures.wash / 100);
    const ratio = contrastRatio(field, role("ground"));
    assert.ok(ratio >= measures.contrast, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test("the measures count the pieces the file exports", () => {
  assert.equal(
    source.match(/^export const [A-Z]\w+ = function/gm)?.length,
    measures.parts,
  );
});
