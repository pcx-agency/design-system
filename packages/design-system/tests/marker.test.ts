import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import {
  channelsFromHex,
  contrastRatio,
  hexFromChannels,
} from "../source/color-math.ts";
import { markerMeasures as measures } from "../source/components/marker-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { constantOf, keyForShare } from "./source-classes.ts";

// The classes of the marker, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/marker.tsx", import.meta.url),
  "utf8",
);

// The classes of one form, from the block of the forms.
const formOf = function formOf(name: string): string[] {
  const block = source.slice(source.indexOf("form: {"));
  const [, classes = ""] =
    new RegExp(`\\b${name}:\\s*"([^"]+)"`).exec(block) ?? [];
  return classes.split(" ");
};

// A class with a value in em, such as `px-[0.2em]` for 0.2.
const emClass = function emClass(prefix: string, value: number): string {
  return `${prefix}-[${value}em]`;
};

// What each color sets: the role of its line and the role of its wash.
const colorRoles = [
  ...source.matchAll(
    /^\s*"?([a-z-]+)"?:\s*"\[--marker-line:var\(--role-([a-z-]+)\)\] \[--marker-wash:var\(--role-([a-z-]+)\)\]"/gm,
  ),
].map(([, key = "", line = "", wash = ""]) => ({ key, line, wash }));

test("the marker has the four brand colors and Slate, each with the role of its line and its wash", () => {
  assert.deepEqual(colorRoles, [
    {
      key: "deep-tech-purple",
      line: "deep-tech-purple-ink",
      wash: "deep-tech-purple-ink",
    },
    {
      key: "electric-blue",
      line: "electric-blue-ink",
      wash: "electric-blue-fill",
    },
    {
      key: "digital-pink",
      line: "digital-pink-ink",
      wash: "digital-pink-fill",
    },
    {
      key: "innovation-yellow",
      line: "innovation-yellow-ink",
      wash: "innovation-yellow-fill",
    },
    { key: "slate", line: "muted-ink", wash: "well" },
  ]);
});

test("every marker is a dashed line of the measure around a wash of the strong strength", () => {
  const surface = constantOf(source, "markerSurface").split(" ");
  assert.equal(measures.line, 1, "a class `border` draws one pixel");
  for (const name of [
    "border",
    "border-dashed",
    "border-(color:--marker-line)",
    `bg-(color:--marker-wash)/${keyForShare(measures.wash)}`,
  ]) {
    assert.ok(surface.includes(name), name);
  }
  assert.match(source, /cva\(\[markerSurface, "text-ink"\]/);
});

test("a running marker is the room of the measures, and follows the words over the lines", () => {
  const running = formOf("running");
  assert.ok(running.includes(emClass("px", measures.running.sides)));
  assert.ok(running.includes(emClass("py", measures.running.ends)));
  assert.ok(running.includes("box-decoration-clone"));
  assert.ok(running.includes("rounded-control"));
});

test("a tight marker is the room, the corners and the line of the measures, on one line", () => {
  const tight = formOf("tight");
  const { sides, top, bottom, corner, leading } = measures.tight;
  for (const name of [
    emClass("px", sides),
    emClass("pt", top),
    emClass("pb", bottom),
    emClass("rounded", corner),
    `leading-[${leading}]`,
    "inline-block",
    "whitespace-nowrap",
  ]) {
    assert.ok(tight.includes(name), name);
  }
});

test("a square marker is a square of the side of the measures, with its letter in the middle", () => {
  const square = formOf("square");
  for (const name of [
    emClass("w", measures.square.side),
    emClass("rounded", measures.square.corner),
    "aspect-square",
    "items-center",
    "justify-center",
  ]) {
    assert.ok(square.includes(name), name);
  }
});

test("the default form is running, and every color must be named", () => {
  assert.match(source, /defaultVariants:\s*\{\s*form: "running",?\s*\}/);
  assert.match(source, /^ {2}color: MarkerColor;$/m);
});

test("a phrase keeps its punctuation tight against the marker, with no space", () => {
  assert.ok(source.includes("const punctuation = /^[.,:;!?]/;"));
  assert.ok(source.includes("{hasMark ? after[0] : null}"));
  assert.doesNotMatch(source, /\bml-\[/);
  assert.ok(
    source.includes(
      `form === "tight" || marked.length < ${measures.shortPhrase} ? "whitespace-nowrap"`,
    ),
  );
});

const floor = 4.5;

// The color of a wash over the ground: the color at that strength, with the ground behind it.
const mixOnto = function mixOnto(
  color: string,
  ground: string,
  strength: number,
): string {
  const top = channelsFromHex(color);
  const under = channelsFromHex(ground);
  const [red = 0, green = 0, blue = 0] = top.map(
    (value, index) => value * strength + (under[index] ?? 0) * (1 - strength),
  );
  return hexFromChannels([red, green, blue]);
};

test("the ink of the words reaches AA on the wash of every color, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground");
    const ink = resolveColor(document, "role.ink");
    for (const entry of colorRoles) {
      const wash = resolveColor(document, `role.${entry.wash}`);
      const behind = mixOnto(wash.hex, ground.hex, measures.wash / 100);
      const ratio = contrastRatio(ink.hex, behind);
      assert.ok(ratio >= floor, `${theme} ${entry.key}: ${ratio.toFixed(2)}`);
    }
  }
});
