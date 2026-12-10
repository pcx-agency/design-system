import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { progressMeasures as measures } from "../source/components/progress-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

const source = readFileSync(
  new URL("../source/components/progress.tsx", import.meta.url),
  "utf8",
);
const styles = readFileSync(
  new URL("../source/components.css", import.meta.url),
  "utf8",
);

// The classes of the piece named by its `data-slot`.
const slot = function slot(name: string): string[] {
  const [, classes = ""] =
    new RegExp(`data-slot="${name}"[^"]*?className="([^"]+)"`, "s").exec(
      source,
    ) ?? [];
  return classes.split(" ");
};

// The classes of a piece that merges its own classes with those from outside, as the first
// argument of the merge.
const merged = function merged(name: string): string[] {
  const [, classes = ""] =
    new RegExp(
      `data-slot="${name}"\\s*className=\\{classNames\\(\\s*"([^"]+)"`,
    ).exec(source) ?? [];
  return classes.split(" ");
};

// The classes of the root, which a call of the merge holds as a string.
const root = (
  /progressVariants\(\{ color \}\),\s*"([^"]+)"/.exec(source)?.[1] ?? ""
).split(" ");

const colorKeys = [
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
  "ink",
  "dark-ink",
  "light-ink",
];

const [, colorBlock = ""] =
  /color: \{([^]+?)\n\s{4}\},\n\s{2}\},/.exec(source) ?? [];

test("the progress has the seven colors of the parts, and electric blue is the default", () => {
  const keys = [...colorBlock.matchAll(/^\s*"?([a-z-]+)"?:/gm)].map(
    (match) => match[1],
  );
  assert.deepEqual(keys, colorKeys);
  assert.match(source, /defaultVariants:\s*\{\s*color: "electric-blue"/);
});

// The empty part of the track, as each color names it: a role, or a share of a role.
const emptyPartOf = function emptyPartOf(key: string) {
  const [, block = ""] =
    new RegExp(`"?${key}"?:\\s*\\n?\\s*"([^"]+)"`).exec(colorBlock) ?? [];
  const [, value = ""] = /\[--progress-track:([^\]]+)\]/.exec(block) ?? [];
  const [, mixed = "", share = ""] =
    /^color-mix\(in_srgb,var\(--role-([a-z-]+)\)_(\d+)%,transparent\)$/.exec(
      value,
    ) ?? [];
  const [, role = mixed] = /^var\(--role-([a-z-]+)\)$/.exec(value) ?? [];
  return { role, share: share === "" ? 100 : Number(share) };
};

const indicatorRole = function indicatorRole(key: string) {
  const [, block = ""] =
    new RegExp(`"?${key}"?:\\s*\\n?\\s*"([^"]+)"`).exec(colorBlock) ?? [];
  return /\[--progress-ink:var\(--role-([a-z-]+)\)\]/.exec(block)?.[1] ?? "";
};

test("every color sets its ink and its empty part, and the pieces read them", () => {
  assert.equal(
    colorBlock.match(/\[--progress-ink:var\(--role-[a-z-]+\)\]/g)?.length,
    7,
  );
  assert.equal(colorBlock.match(/\[--progress-track:[^\]]+\]/g)?.length, 7);
  assert.ok(slot("progress-indicator").includes("bg-(color:--progress-ink)"));
  assert.ok(slot("progress-track").includes("bg-(color:--progress-track)"));
  // No role of the theme is drawn on a piece itself: the color names it.
  for (const name of ["progress-track", "progress-indicator"]) {
    assert.ok(!slot(name).some((entry) => entry.includes("--role-")), name);
  }
});

test("a color of the theme takes the quiet line for the empty part, and a fixed ink takes a wash of itself", () => {
  for (const key of colorKeys.slice(0, 5)) {
    assert.deepEqual(emptyPartOf(key), {
      role: measures.track.role,
      share: 100,
    });
  }
  for (const key of colorKeys.slice(5)) {
    assert.deepEqual(emptyPartOf(key), {
      role: key,
      share: measures.track.share,
    });
  }
});

// The owner's note of 2026-12-09: in the light theme the indicator was hard to tell from the
// empty part. The empty part was the line of a field, held at three to one against the ground,
// and the indicator the ink of its color, held at AA against it, so both were dark and only
// their hue told them apart. The empty part is now the quiet line, and the indicator reaches
// three to one against it. The numbers are read from the tokens, so a change of a color that
// brings the two close again fails here.
test("the indicator reaches three to one against the empty part, and against the ground, in every color and both themes", () => {
  // The field a fixed ink is made for is the other fixed ink.
  const fields: Record<string, string> = {
    "dark-ink": "light-ink",
    "light-ink": "dark-ink",
  };
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`);
    for (const key of colorKeys) {
      const ground = role(fields[key] ?? "ground").hex;
      const { role: name, share } = emptyPartOf(key);
      // A role may be a wash itself, as the quiet line is, so its own strength counts too.
      const { hex, alpha } = role(name);
      const empty = mixOnto(hex, ground, alpha * (share / 100));
      const ink = role(indicatorRole(key)).hex;
      const ratio = contrastRatio(ink, empty);
      assert.ok(
        ratio >= measures.track.contrast,
        `${theme} ${key} indicator on the empty part: ${ratio.toFixed(2)}`,
      );
      const onGround = contrastRatio(ink, ground);
      assert.ok(
        onGround >= measures.track.contrast,
        `${theme} ${key} indicator on the ground: ${onGround.toFixed(2)}`,
      );
    }
  }
});

test("the track and the indicator are a line of 4 pixels with round ends", () => {
  const track = slot("progress-track");
  assert.ok(track.includes("h-1"));
  assert.equal(measures.track.thickness, 1 * measures.unit);
  for (const name of ["rounded-pill", "overflow-hidden", "w-full"]) {
    assert.ok(track.includes(name), name);
  }
  const indicator = slot("progress-indicator");
  assert.ok(indicator.includes("rounded-pill"));
  assert.ok(indicator.includes("h-full"));
  assert.ok(!track.concat(indicator).includes("rounded-full"));
});

test("8 pixels stand between the words and the track", () => {
  assert.ok(root.includes("gap-2"));
  assert.equal(measures.gap, 2 * measures.unit);
});

test("the width of the indicator moves over the measure, and with reduced motion it jumps", () => {
  const indicator = slot("progress-indicator");
  assert.ok(indicator.includes("transition-[width]"));
  assert.ok(indicator.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(indicator.includes("motion-reduce:transition-none"));
});

test("an unknown end draws a third of the track, which slides, and with reduced motion stands still in the middle", () => {
  const indicator = slot("progress-indicator");
  assert.ok(
    indicator.includes(
      `data-indeterminate:w-${measures.unknown.width}/${measures.unknown.parts}`,
    ),
  );
  assert.ok(indicator.includes("data-indeterminate:animate-progress"));
  assert.ok(
    indicator.includes("motion-reduce:data-indeterminate:animate-none"),
  );
  // A third of the track, moved by its own width: one third in, which is the middle.
  assert.ok(
    indicator.includes("motion-reduce:data-indeterminate:translate-x-full"),
  );
  assert.equal(measures.unknown.parts, 3);
});

test("the slide is the animation of the style sheet, and its time is the measure", () => {
  assert.match(
    styles,
    new RegExp(`--animate-progress: progress-slide ${measures.slide}ms `),
  );
  // The block starts one width before the track and ends past it, so it enters and leaves.
  assert.match(styles, /from \{\s*translate: -100% 0;/);
  assert.match(styles, /to \{\s*translate: 300% 0;/);
});

test("the label is small, semi-bold and in the ink, and the value is small, quiet and tabular, at the end", () => {
  const label = merged("progress-label");
  for (const name of ["text-small", "font-semi-bold", "text-ink"]) {
    assert.ok(label.includes(name), name);
  }
  const value = merged("progress-value");
  for (const name of [
    "text-small",
    "text-muted-ink",
    "tabular-nums",
    "ms-auto",
  ]) {
    assert.ok(value.includes(name), name);
  }
});

test("the progress draws its track and its indicator after its children", () => {
  assert.match(
    source,
    /\{children\}\s*<ProgressPrimitive\.Track[^]*<ProgressPrimitive\.Indicator/,
  );
});

test("the comment asks for a name where there is no label, and says the value is not announced", () => {
  assert.match(
    source,
    /no `ProgressLabel` has no name, so\s*\/\/ a caller must give it an `aria-label`/,
  );
  assert.match(source, /A screen reader is not told as the value changes/);
});

test("the progress has no shadow, no gradient and no animation of its own", () => {
  assert.ok(!/shadow|gradient|keyframes/.test(source));
  assert.ok(!/animate-(?!progress|none)/.test(source));
});

test("the progress exports its look, as every part does with its main variants", () => {
  assert.match(source, /^export const progressVariants = cva\(/m);
  assert.equal(measures.parts, 3);
  assert.equal(source.match(/^export const [A-Z]\w+ = function/gm)?.length, 3);
});
