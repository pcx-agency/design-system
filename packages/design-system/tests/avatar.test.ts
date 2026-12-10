import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { avatarMeasures as measures } from "../source/components/avatar-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare } from "./source-classes.ts";

// The classes of the avatar, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/avatar.tsx", import.meta.url),
  "utf8",
);

const colorKeys = [
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
  "ink",
  "dark-ink",
  "light-ink",
];

// The words of one quoted string that follows a key, such as the classes of a size.
const classesOf = function classesOf(key: string): string[] {
  const [, classes = ""] =
    new RegExp(`\\b"?${key}"?:\\s*"([^"]+)"`).exec(source) ?? [];
  return classes.split(" ");
};

// The base of a call of `cva`: the first string of it.
const baseOf = function baseOf(name: string): string[] {
  const [, classes = ""] =
    new RegExp(`${name} = cva\\(\\s*"([^"]+)"`).exec(source) ?? [];
  return classes.split(" ");
};

// The block of the colors, which both the avatar and its badge take.
const [, colorBlock = ""] =
  /const colors = \{([^]+?)\n\} as const;/.exec(source) ?? [];

// The role behind each color: the one custom property it sets.
const roles = [
  ...colorBlock.matchAll(
    /^\s*"?([a-z-]+)"?:\s*"\[--avatar-ink:var\(--role-([a-z-]+)\)\]"/gm,
  ),
].map(([, key = "", role = ""]) => ({ key, role }));

// A fixed ink stands on a field of its own: the other fixed ink.
const standing: Record<string, string> = {
  "dark-ink": "light-ink",
  "light-ink": "dark-ink",
};

const base = baseOf("avatarVariants");
const badge = baseOf("avatarBadgeVariants");

test("the avatar has the seven colors of the parts, each naming only its ink", () => {
  assert.deepEqual(
    roles.map((entry) => entry.key),
    colorKeys,
  );
  assert.equal(
    colorBlock.match(/--avatar-/g)?.length,
    colorKeys.length,
    "each color sets one custom property",
  );
});

test("the avatar is the ink by default, and its badge is Electric Blue", () => {
  assert.match(
    source,
    /defaultVariants:\s*\{\s*\/\/[^\n]*\n\s*color: "ink",\s*size: "default",\s*shape: "circle",?\s*\}/,
  );
  assert.match(source, /defaultVariants: \{ color: "electric-blue" \}/);
  // The comment says why the default is the ink.
  assert.ok(source.includes("a person is not an action"));
});

test("each size is a height of the Button: its class is the measure over the unit", () => {
  for (const [size, height] of Object.entries(measures.heights)) {
    const [name = ""] = classesOf(size);
    assert.equal(name, `size-${height / measures.unit}`, size);
    assert.equal(
      height % measures.unit,
      0,
      `${size} is a multiple of the unit`,
    );
  }
  // The Button's heights, which the avatar takes by name.
  const button = readFileSync(
    new URL("../source/components/button.tsx", import.meta.url),
    "utf8",
  );
  for (const [size, height] of Object.entries(measures.heights)) {
    assert.ok(
      button.includes(`h-${height / measures.unit}`),
      `${size}: the Button has no h-${height / measures.unit}`,
    );
  }
});

test("a circle is the pill and a square is the corner of a control", () => {
  assert.deepEqual(classesOf("circle"), ["rounded-pill"]);
  assert.deepEqual(classesOf("square"), ["rounded-control"]);
  assert.ok(!source.includes("rounded-full"));
});

test("the picture and the letter take the corner of the avatar whole, its radius and its shape", () => {
  // A square avatar is a squircle with a larger radius where the browser draws one. A picture
  // that took the radius alone was drawn nearly round inside it, and the ground showed at its
  // corners. Every piece that takes the radius of the avatar takes its shape with it.
  const inherited = source.match(/rounded-\[inherit\]/g) ?? [];
  assert.equal(inherited.length, 2);
  for (const part of ["AvatarImage", "AvatarFallback"]) {
    const start = source.indexOf(`export const ${part} =`);
    const block = source.slice(start, source.indexOf("\nexport ", start + 1));
    assert.match(block, /rounded-\[inherit\]/, part);
    assert.match(block, /\[corner-shape:inherit\]/, part);
  }
});

test("a hairline stands around the field, with no ring and no blend mode", () => {
  assert.equal(measures.line, 1, "a class `border` draws one pixel");
  assert.ok(base.includes("border"));
  assert.ok(!/\bring\b|ring-|blend|mask/.test(source.replace(/\/\/.*$/gm, "")));
});

test("a brand color gives the hairline its ink, and an ink keeps the quiet line", () => {
  // The base names no color of the line: the color of the avatar brings it.
  assert.ok(!base.some((name) => name.startsWith("border-")));
  assert.match(source, /const colorLine = "border-\(color:--avatar-ink\)";/);
  assert.match(source, /const quietLine = "border-field-line";/);
  const [, block = ""] =
    /const avatarColors = \{([^]+?)\n\} as const;/.exec(source) ?? [];
  const brands = [
    "deep-tech-purple",
    "electric-blue",
    "digital-pink",
    "innovation-yellow",
  ];
  const inks = ["ink", "dark-ink", "light-ink"];
  for (const key of brands) {
    assert.ok(
      block.includes(`"${key}": \`\${colors["${key}"]} \${colorLine}\``),
      `${key} takes the line of its color`,
    );
  }
  for (const key of inks) {
    const own = key === "ink" ? "colors.ink" : `colors["${key}"]`;
    assert.ok(
      block.includes(`"${key}": \`\${${own}} \${quietLine}\``),
      `${key} keeps the quiet line`,
    );
  }
  assert.match(source, /color: avatarColors,/);
});

// The sizes of the type scale the letter and the count stand in, in pixels.
const typeSizes: Record<string, number> = {
  "text-label": 12,
  "text-small": 14,
  "text-sub-heading": 18,
  "text-heading": 22,
};

test("one letter stands large, a little under half the height of its avatar, at the semi-bold weight", () => {
  const [, letter = ""] =
    /const letterClasses =\s*"([^"]+)"/.exec(source) ?? [];
  const names = letter.split(" ");
  const sizeAt = function sizeAt(prefix: string) {
    const name = names.find((entry) =>
      prefix === ""
        ? !entry.includes(":")
        : entry.startsWith(`group-data-[size=${prefix}]/avatar:`),
    );
    return typeSizes[(name ?? "").split(":").at(-1) ?? ""];
  };
  assert.equal(sizeAt(""), measures.letter.default);
  assert.equal(sizeAt("small"), measures.letter.small);
  assert.equal(sizeAt("large"), measures.letter.large);
  for (const size of ["small", "default", "large"] as const) {
    const share = measures.letter[size] / measures.heights[size];
    assert.ok(share >= 0.4 && share < 0.5, `${size}: ${share}`);
  }
  assert.match(
    source,
    /data-slot="avatar-fallback"[^]*?letterClasses,\s*toneClasses,/,
  );
  assert.ok(source.includes('"font-semi-bold text-(color:--avatar-ink)"'));
  // The field is the ink at the share of the wash, over the ground of a group or over nothing.
  assert.ok(
    base.includes(
      `bg-[color-mix(in_oklab,var(--avatar-ink)_var(--opacity-${keyForShare(measures.wash)}),var(--avatar-ground,transparent))]`,
    ),
  );
  assert.ok(source.includes("text-(color:--avatar-ink)"));
});

test("the letter is hidden from a screen reader, and a name makes the avatar a picture", () => {
  assert.match(source, /data-slot="avatar-fallback"\s*aria-hidden="true"/);
  assert.ok(source.includes('role={name === undefined ? undefined : "img"}'));
  assert.ok(source.includes("aria-label={name}"));
  assert.ok(
    source.includes("aria-hidden={name === undefined ? true : undefined}"),
  );
  // The picture is decorative: the avatar says the name.
  assert.match(source, /data-slot="avatar-image"\s*alt=""/);
});

test("the badge is the measure at each size, with a line of 2 pixels in the color of the ground", () => {
  for (const [size, point] of Object.entries(measures.point)) {
    assert.ok(
      badge.includes(
        `group-data-[size=${size}]/avatar:size-${point / measures.unit}`,
      ),
      `${size}: ${point}`,
    );
  }
  assert.equal(measures.cutout, 2);
  assert.ok(badge.includes(`outline-${measures.cutout}`));
  assert.ok(badge.includes("outline-ground"));
  assert.ok(badge.includes("end-0"));
  assert.ok(badge.includes("bottom-0"));
  assert.ok(badge.includes("rounded-pill"));
  // A screen reader never reaches it inside an avatar, so it holds no word and is hidden: the
  // fact stands in the name of the avatar or in words beside it.
  assert.match(source, /data-slot="avatar-badge"\s*aria-hidden="true"/);
  assert.doesNotMatch(source, /sr-only/);
});

test("a group overlaps its avatars by the measure and cuts each with a line in the ground color", () => {
  const [, group = ""] =
    /data-slot="avatar-group"[^]*?className=\{classNames\(\s*"([^"]+)"/.exec(
      source,
    ) ?? [];
  const names = group.split(" ");
  assert.ok(
    names.includes(`*:not-first:-ms-${measures.overlap / measures.unit}`),
  );
  assert.ok(names.includes(`*:outline-${measures.cutout}`));
  // The group names the ground once: the cut line and the solid field of each avatar read it.
  assert.ok(names.includes("[--avatar-ground:var(--color-ground)]"));
  assert.ok(names.includes("*:outline-(color:--avatar-ground)"));
  assert.match(source, /role="group"\s*aria-label=\{label\}/);
});

test("the count is a picture with a name, and it takes the size and the color of its avatars", () => {
  assert.match(source, /data-slot="avatar-group-count"/);
  assert.ok(source.includes('role="img"'));
  assert.ok(source.includes("aria-label={label}"));
  // A count holds more characters than a letter, so it stands smaller.
  const [, count = ""] = /const countClasses = "([^"]+)"/.exec(source) ?? [];
  const names = count.split(" ");
  assert.equal(typeSizes[names[0] ?? ""], measures.count.default);
  assert.equal(
    typeSizes[(names[1] ?? "").replace("data-[size=small]:", "")],
    measures.count.small,
  );
  assert.match(
    source,
    /data-slot="avatar-group-count"[^]*?countClasses,\s*toneClasses,/,
  );
  for (const size of ["small", "default", "large"] as const) {
    assert.ok(measures.count[size] <= measures.letter[size]);
  }
});

test("the picture takes no keepMounted, so it never stands beside the letter", () => {
  assert.match(
    source,
    /Omit<\s*AvatarPrimitive\.Image\.Props,\s*"className" \| "keepMounted"\s*>/,
  );
  assert.doesNotMatch(source, /keepMounted[=:]/);
});

test("nothing in the avatar moves, so reduced motion has nothing to answer", () => {
  const code = source.replace(/\/\/.*$/gm, "");
  assert.ok(!/transition|animate|duration-|translate/.test(code));
});

const wash = measures.wash / 100;

test("the letter of every color reaches AA on its field, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const { key, role } of roles) {
      const ground = resolveColor(
        document,
        `role.${standing[key] ?? "ground"}`,
      );
      const ink = resolveColor(document, `role.${role}`);
      assert.equal(ink.alpha, 1, `${theme} ${role} is opaque`);
      const field = mixOnto(ink.hex, ground.hex, wash);
      const ratio = contrastRatio(ink.hex, field);
      assert.ok(
        ratio >= measures.contrast.letters,
        `${theme} ${key}: ${ratio.toFixed(2)}`,
      );
    }
  }
});

test("the point of every color reaches three to one on the ground, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    for (const { key, role } of roles) {
      const ground = resolveColor(
        document,
        `role.${standing[key] ?? "ground"}`,
      );
      const ink = resolveColor(document, `role.${role}`);
      const ratio = contrastRatio(ink.hex, ground.hex);
      assert.ok(
        ratio >= measures.contrast.mark,
        `${theme} ${key}: ${ratio.toFixed(2)}`,
      );
    }
  }
});

test("the hairline reaches three to one on the ground, and on a field of a fixed ink, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const line = resolveColor(document, "role.field-line");
    assert.equal(line.alpha, 1, `${theme} the line is opaque`);
    for (const field of ["ground", "dark-ink", "light-ink"]) {
      const behind = resolveColor(document, `role.${field}`);
      const ratio = contrastRatio(line.hex, behind.hex);
      assert.ok(
        ratio >= measures.contrast.mark,
        `${theme} on ${field}: ${ratio.toFixed(2)}`,
      );
    }
  }
});

test("the measures count the six pieces the file exports", () => {
  const pieces = [
    ...source.matchAll(/^export const (Avatar\w*) = function \1\b/gm),
  ];
  assert.equal(pieces.length, measures.parts);
});
