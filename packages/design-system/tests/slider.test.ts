import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { sliderMeasures as measures } from "../source/components/slider-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf, classesOf as classesIn } from "./source-classes.ts";

const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}.tsx`, import.meta.url),
    "utf8",
  );
};

// The look of the slider stands in a file of its own, with no "use client", so a server can call
// it. The checks read the two files as one source.
const sliderSource = read("slider");
const sliderClasses = readFileSync(
  new URL("../source/components/slider-classes.ts", import.meta.url),
  "utf8",
);
const source = `${sliderClasses}\n${sliderSource}`;
const button = read("button");

// The classes of the part named by its `data-slot`.
const slot = function slot(name: string): string[] {
  const [, classes = ""] =
    new RegExp(`data-slot="${name}"[^"]*?className="([^"]+)"`, "s").exec(
      source,
    ) ?? [];
  return classes.split(" ");
};

// The classes of the root, which a call of the merge holds as a string.
const root = classesIn(
  /sliderVariants\(\{ color \}\),\s*((?:buttonClasses\.\w+,\s*)*"[^"]+")/.exec(
    source,
  )?.[1] ?? "",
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
  /color: \{([^]+?)\n\s{6}\},\n\s{4}\},/.exec(source) ?? [];

// The classes of one color. The key is read at the start of its line, so `ink` never reads the
// end of `digital-pink`.
const classesOf = function classesOf(key: string) {
  const [, classes = ""] =
    new RegExp(`^\\s*"?${key}"?:\\s*\\n?\\s*"([^"]+)"`, "m").exec(colorBlock) ??
    [];
  return classes;
};

// The first argument of the `cva` call: what every color shares, which is the error theme.
const base = baseOf(source);
const baseClasses = base.split(" ");

test("the slider has the seven colors of the button, and electric blue is the default", () => {
  const keys = [...colorBlock.matchAll(/^\s*"?([a-z-]+)"?:/gm)].map(
    (match) => match[1],
  );
  assert.deepEqual(keys, colorKeys);
  assert.match(source, /defaultVariants:\s*\{\s*color: "electric-blue"/);
});

test("every color gives the fill and the strong fill, from the same roles as the button", () => {
  for (const key of colorKeys) {
    const block = classesOf(key);
    assert.match(block, /\[--slider-fill:var\(--role-[a-z-]+\)\]/, key);
    assert.match(block, /\[--slider-fill-strong:var\(--role-[a-z-]+\)\]/, key);
    const roles = [
      ...block.matchAll(/--slider-fill(?:-strong)?:var\(--role-([a-z-]+)\)/g),
    ];
    for (const [, role = ""] of roles) {
      if (key.endsWith("ink") && role.includes("ink")) {
        assert.ok(button.includes(`var(--role-${role})`), `${key}: ${role}`);
      } else {
        assert.ok(button.includes(`--role-${role}`), `${key}: ${role}`);
      }
    }
  }
});

test("the track is 4 pixels thick, a pill, and its empty part is named by the color", () => {
  const track = slot("slider-track");
  assert.ok(track.includes("data-[orientation=horizontal]:h-1"));
  assert.ok(track.includes("data-[orientation=vertical]:w-1"));
  // The pill is the token of the pill, as on the badge and the toggle group.
  assert.ok(track.includes("rounded-pill"));
  assert.ok(!track.includes("rounded-full"));
  assert.ok(track.includes("bg-(color:--slider-track)"));
  // No role of the theme is drawn on the track itself: the color of the slider names it.
  assert.ok(!track.some((name) => name.includes("--role-")));
});

// The empty part of the track, as each color names it: a role, or a share of a role.
const emptyPartOf = function emptyPartOf(key: string) {
  const [, value = ""] =
    /\[--slider-track:([^\]]+)\]/.exec(classesOf(key)) ?? [];
  const [, mixed = "", share = ""] =
    /^color-mix\(in_srgb,var\(--role-([a-z-]+)\)_(\d+)%,transparent\)$/.exec(
      value,
    ) ?? [];
  const [, role = mixed] = /^var\(--role-([a-z-]+)\)$/.exec(value) ?? [];
  return { role, share: share === "" ? 100 : Number(share) };
};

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

// The owner's note of 2026-12-09: in the light theme the filled part was hard to tell from the
// empty part. The empty part was the line of a field, held at three to one against the ground,
// and the filled part the ink of its color, held at AA against it, so both were dark and only
// their hue told them apart. The empty part is now the quiet line, and the filled part reaches
// three to one against it, in an error too. The numbers are read from the tokens, so a change
// of a color that brings the two close again fails here.
test("the filled part reaches three to one against the empty part, in every color, in an error, and in both themes", () => {
  // The field a fixed ink is made for is the other fixed ink.
  const fields: Record<string, string> = {
    "dark-ink": "light-ink",
    "light-ink": "dark-ink",
  };
  const roleForRange = function roleForRange(key: string) {
    return (
      /\[--slider-ink:var\(--role-([a-z-]+)\)\]/.exec(classesOf(key))?.[1] ?? ""
    );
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
      const filled = contrastRatio(role(roleForRange(key)).hex, empty);
      assert.ok(
        filled >= measures.track.contrast,
        `${theme} ${key}: ${filled.toFixed(2)}`,
      );
      // An error keeps the empty part and turns the filled part to the error ink. The fixed
      // inks stand on a color field, where an error is never shown.
      if (!(key in fields)) {
        const error = contrastRatio(role("error-ink").hex, empty);
        assert.ok(
          error >= measures.track.contrast,
          `${theme} ${key} in an error: ${error.toFixed(2)}`,
        );
      }
    }
  }
});

test("the filled part takes the ink", () => {
  assert.ok(slot("slider-range").includes("bg-(color:--slider-ink)"));
});

test("the thumb is a circle of 20 pixels in the fill, with a hairline in its ink", () => {
  const thumb = slot("slider-thumb");
  for (const name of [
    "size-5",
    "rounded-full",
    "border",
    "border-(color:--slider-ink)",
    "bg-(color:--slider-fill)",
  ]) {
    assert.ok(thumb.includes(name), name);
  }
});

test("the thumb takes the strong fill under the pointer and while dragged, with no shadow and no growth", () => {
  const thumb = slot("slider-thumb");
  assert.ok(thumb.includes("hover:bg-(color:--slider-fill-strong)"));
  assert.ok(thumb.includes("data-dragging:bg-(color:--slider-fill-strong)"));
  assert.equal(
    thumb.filter((name) => /shadow|scale|ring-\d|^size-(?!5$)/.test(name))
      .length,
    0,
  );
});

test("the thumb shows the focus outline of the button, and the touch target of 44 pixels", () => {
  const thumb = slot("slider-thumb");
  for (const name of [
    "outline-focus",
    "has-focus-visible:outline-(length:--line-strong)",
    "has-focus-visible:outline-offset-focus",
    "pointer-coarse:after:absolute",
    "pointer-coarse:after:size-full",
    "pointer-coarse:after:min-h-11",
    "pointer-coarse:after:min-w-11",
  ]) {
    assert.ok(thumb.includes(name), name);
  }
});

// The recipe of the button, but for `relative`: Base UI places the thumb with
// `position: absolute` in its own style, which already holds the unseen box.
test("the touch target of the thumb is the recipe of the button, without relative", () => {
  const thumb = slot("slider-thumb");
  const buttonBase = baseOf(button);
  const recipe = buttonBase
    .split(" ")
    .filter((name) => name.startsWith("pointer-coarse:after:"));
  assert.ok(recipe.length > 0);
  for (const name of recipe) {
    assert.ok(thumb.includes(name), name);
  }
  assert.ok(!thumb.includes("pointer-coarse:after:size-11"));
  assert.ok(!thumb.includes("relative"));
});

test("a disabled slider is at half opacity and takes no pointer events", () => {
  assert.ok(root.includes("data-disabled:pointer-events-none"));
  assert.ok(root.includes("data-disabled:opacity-50"));
});

test("a thumb takes its name from the prop, and none inside a field, so the field's label stands", () => {
  assert.match(source, /accessibleNames\?: string \| readonly string\[\]/);
  assert.match(source, /aria-label=\{names\?\.\[index\]\}/);
});

test("the thumb leaves the disabled look to the root, so it is dimmed once", () => {
  assert.equal(
    slot("slider-thumb").filter((name) => name.includes("disabled")).length,
    0,
  );
  assert.ok(root.includes("data-disabled:opacity-50"));
});

// The pixels of a class such as `h-5` or `size-11`, in the unit of space.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-\\d+$`).test(name),
  );
  return Number(found?.slice(prefix.length + 1)) * measures.unit;
};

test("the measures hold the track, the thumb, the box and the touch target", () => {
  const track = slot("slider-track");
  assert.equal(
    pixelsOf(
      track.map((name) => name.replace("data-[orientation=horizontal]:", "")),
      "h",
    ),
    measures.track.thickness,
  );
  assert.equal(pixelsOf(slot("slider-thumb"), "size"), measures.thumb);
  assert.equal(
    pixelsOf(
      root.map((name) => name.replace("data-[orientation=horizontal]:", "")),
      "h",
    ),
    measures.box,
  );
  assert.equal(measures.box, measures.thumb);
  for (const prefix of ["min-h", "min-w"]) {
    assert.equal(
      pixelsOf(
        slot("slider-thumb")
          .filter((name) => name.startsWith("pointer-coarse:after:"))
          .map((name) => name.replace("pointer-coarse:after:", "")),
        prefix,
      ),
      measures.touch,
      prefix,
    );
  }
  assert.ok(
    slot("slider-control").includes("data-[orientation=vertical]:min-h-40"),
  );
  assert.equal(40 * measures.unit, measures.minimumHeight);
});

test("the thumbs are as many as the value holds", () => {
  assert.match(source, /Array\.isArray\(current\) \? current\.length : 1/);
});

// The line of the thumb and the filled part of the track are the ink of the color, which is held
// to AA against the ground, so three to one is met with room. The five theme colors are measured
// on the ground. The dark-ink and the light-ink are made for a color field, so they are not.
test("the ink of each theme color reaches three to one against the ground, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    for (const key of colorKeys.slice(0, 5)) {
      const role = key === "ink" ? "ink" : `${key}-ink`;
      const ink = resolveColor(document, `role.${role}`).hex;
      const ratio = contrastRatio(ink, ground);
      assert.ok(ratio >= 3, `${theme} ${key}: ${ratio.toFixed(2)}`);
    }
  }
});

test("every color sets its ink, and the thumb line and the filled part take it", () => {
  // Counted in the colors, because the error theme names the ink and the track once more.
  assert.equal(
    colorBlock.match(/\[--slider-ink:var\(--role-[a-z-]+\)\]/g)?.length,
    7,
  );
  assert.equal(colorBlock.match(/\[--slider-track:[^\]]+\]/g)?.length, 7);
  assert.ok(slot("slider-thumb").includes("border-(color:--slider-ink)"));
  assert.ok(slot("slider-range").includes("bg-(color:--slider-ink)"));
  assert.ok(!slot("slider-range").includes("bg-(color:--slider-fill)"));
});

// The fault this names: the slider had no error look at all, although a field takes a slider
// as its control.
test("in an error the filled part and the thumb take the error theme", () => {
  for (const name of ["fill", "fill-strong", "ink"]) {
    const expected = `data-invalid:[--slider-${name}:var(--role-error-${name})]`;
    assert.ok(baseClasses.includes(expected), expected);
  }
  // Nothing draws the error by itself. Every class reads the values, so the thumb and the
  // filled part can't keep the color of the slider.
  assert.ok(!/(?:border|bg|text)-error-/.test(source));
});

// The owner's rule of 2026-12-07: a red filled part over a red track is poor. The fault this
// names: in an error the empty part of the track took the error ink too, so the filled part
// stood red on red.
test("in an error the empty part of the track stays the quiet line it is at rest", () => {
  assert.ok(
    !baseClasses.some((entry) => entry.includes("--slider-track")),
    "an error must not set the empty part",
  );
  // The colors are the only place that sets it, once each.
  assert.equal(colorBlock.match(/\[--slider-track:[^\]]+\]/g)?.length, 7);
});

test("in an error the line of the thumb and the filled part are the error ink, which reaches three to one against the ground in both themes", () => {
  // Both read the ink, and an error sets the ink to the error ink.
  assert.ok(slot("slider-thumb").includes("border-(color:--slider-ink)"));
  assert.ok(slot("slider-range").includes("bg-(color:--slider-ink)"));
  assert.ok(
    baseClasses.includes("data-invalid:[--slider-ink:var(--role-error-ink)]"),
  );
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const ratio = contrastRatio(role("error-ink"), role("ground"));
    assert.ok(ratio >= 3, `${theme}: ${ratio.toFixed(2)}`);
  }
});

// The fault this names: `aria-invalid` and `aria-describedby` went to the root, which is a
// group. A screen reader never says them there, so the thumb a person moves was neither marked
// as wrong nor tied to the words that say why.
test("an error and a description given to the slider reach the input of every thumb, and the group keeps neither", () => {
  assert.match(source, /"aria-invalid": invalid,/);
  assert.match(source, /"aria-describedby": descriptions,/);
  const tagForRoot = /<SliderPrimitive\.Root[^>]+>/.exec(source)?.[0] ?? "";
  assert.ok(!tagForRoot.includes("aria-invalid"));
  assert.ok(!tagForRoot.includes("aria-describedby"));
  // The look is set on the root, where the classes read it.
  assert.ok(
    tagForRoot.includes('{...(isInvalid ? { "data-invalid": "" } : {})}'),
  );
  const tagForThumb = /<SliderPrimitive\.Thumb[^>]+>/.exec(source)?.[0] ?? "";
  assert.ok(tagForThumb.includes("aria-describedby={descriptions}"));
  assert.ok(
    tagForThumb.includes("inputRef={isInvalid ? flagInvalid : undefined}"),
  );
  // The mark is written on the input, and taken off when the error ends.
  assert.match(source, /input\?\.setAttribute\("aria-invalid", "true"\)/);
  assert.match(source, /input\?\.removeAttribute\("aria-invalid"\)/);
});

// The fault this names: the root said `data-invalid={undefined}` while the slider itself was
// fine. Base UI sets that mark from a field in an error, and a key with no value wiped it, so
// a slider in such a field kept the color it has at rest.
test("the slider sets the invalid mark only when it is wrong itself, so the mark of a field stays", () => {
  const tagForRoot = /<SliderPrimitive\.Root[^>]+>/.exec(source)?.[0] ?? "";
  assert.ok(!tagForRoot.includes("data-invalid={"));
});

test("the motion is the measure, read from the classes of the thumb", () => {
  assert.ok(slot("slider-thumb").includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
});

test("the slider exports its look, as every part does with its main variants", () => {
  assert.match(sliderClasses, /^export const sliderVariants = cva\(/m);
});

test("the look of the slider stands in a file a server can call, and the part reads it there", () => {
  assert.doesNotMatch(sliderClasses, /^"use client"/m);
  assert.doesNotMatch(sliderSource, /^export const sliderVariants/m);
  assert.match(
    sliderSource,
    /import \{ sliderVariants \} from "\.\/slider-classes\.ts";/,
  );
});

// Base UI moves a thumb by its large step on Page Up, Page Down, and Shift with an arrow key,
// and counts it in values, 10 by default. On a slider that steps by 500 that is less than a
// step, and the thumb moved nothing. The slider counts it in steps of its own, unless the
// caller sets one, and hands both to Base UI.
test("a large step is ten steps of the slider, unless the caller sets one", () => {
  const slider = sliderSource.slice(
    sliderSource.indexOf("export const Slider = function Slider"),
  );
  assert.match(source, /^const stepsInLargeStep = 10;$/m);
  assert.match(slider, /\bstep = 1,/);
  assert.match(slider, /\blargeStep = step \* stepsInLargeStep,/);
  assert.match(slider, /\bstep=\{step\}/);
  assert.match(slider, /\blargeStep=\{largeStep\}/);
});
