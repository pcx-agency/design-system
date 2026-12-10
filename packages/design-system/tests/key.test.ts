import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import * as lucide from "lucide-react";
import { createElement } from "react";
import type { ElementType } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { layout } from "../generated/layout.ts";
import { typography } from "../generated/typography.ts";
import { contrastRatio } from "../source/color-math.ts";
import { keyMeasures as measures } from "../source/components/key-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the key, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/key.tsx", import.meta.url),
  "utf8",
);
const themeCss = readFileSync(
  new URL("../generated/theme.css", import.meta.url),
  "utf8",
);

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 24 for `h-6`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const key = partSource("Key");

// The set of icons, which draws the signs of the keys from Lucide, on the props every mark
// shares.
const icons = readFileSync(
  new URL("../source/components/icons.tsx", import.meta.url),
  "utf8",
);
const group = partSource("KeyGroup");
const keyClasses = key.split(/[\s"]+/);
const groupClasses = group.split(/[\s"]+/);

test("the key exports its two parts with their types, and the measures count them", () => {
  for (const name of ["Key", "KeyGroup"]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"), name);
    assert.match(
      source,
      new RegExp(`data-slot="${name === "Key" ? "key" : "key-group"}"`),
    );
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

test("both parts are real kbd elements, the group around the keys", () => {
  assert.match(key, /<kbd\b/);
  assert.match(group, /<kbd\b/);
  assert.doesNotMatch(source, /<(?:div|button|code)\b/);
});

test("a key is 24 pixels tall and at least 24 wide, with 6 pixels of room at each side", () => {
  assert.equal(pixelsOf(keyClasses, "h"), measures.height);
  assert.equal(pixelsOf(keyClasses, "min-w"), measures.width);
  assert.equal(pixelsOf(keyClasses, "px"), measures.padding);
  assert.equal(measures.height, 24);
  assert.equal(measures.padding, 6);
});

test("the room between two keys of a group is 4 pixels", () => {
  assert.equal(pixelsOf(groupClasses, "gap"), measures.gap);
  assert.equal(measures.gap, 4);
});

test("a hairline from the token stands around the key, in the quiet line", () => {
  assert.ok(keyClasses.includes("border"));
  assert.ok(keyClasses.includes("border-line"));
  assert.match(themeCss, new RegExp(`--line-hairline: ${measures.line}px;`));
});

test("the corner is the corner of a control less two units, never a typed value", () => {
  const control = layout.radii.find((radius) => radius.key === "control");
  assert.ok(keyClasses.includes("rounded-control-in-2"));
  assert.equal((control?.pixels ?? 0) - 2 * measures.unit, measures.radius);
  // A control's own corner is half the height of a key, which draws a pill.
  assert.equal((control?.pixels ?? 0) * 2, measures.height);
});

test("the key is the code font in the small style, in the ink, with no fill and no bevel", () => {
  const small = typography.styles.find((style) => style.key === "small");
  assert.equal(small?.lineHeightPixels, 20);
  assert.ok(keyClasses.includes("font-mono"));
  assert.ok(keyClasses.includes("text-small"));
  assert.ok(keyClasses.includes("text-ink"));
  assert.ok(
    !keyClasses.some((name) => /^bg-|^shadow|^ring|^border-[tblr]-/.test(name)),
  );
});

test("the words of a key stay selectable and a touch never presses it", () => {
  assert.doesNotMatch(source, /select-none|pointer-events-none|\btabIndex\b/);
});

test("a key is named by its sign, and the key draws the sign and reads its name", () => {
  // The caller passes the name of a key, never a sign as text and never a label of its own.
  assert.match(source, /^export type KeySign =/m);
  assert.match(source, /sign: KeySign;\s+children\?: never;/);
  assert.match(source, /sign\?: undefined;/);
  assert.doesNotMatch(source, /\blabel\b/);
  // The sign is a mark of the set, hidden from a screen reader as every mark is, and the name
  // stands beside it, unseen.
  assert.match(
    key,
    /<Sign data-slot="key-sign" className="-mx-1 shrink-0" \/>/,
  );
  assert.match(icons, /"aria-hidden": true,/);
  assert.match(key, /<span className="sr-only">\{shown\.name\}<\/span>/);
  assert.doesNotMatch(source, /<svg\b|<path\b/);
  // No sign is typed as text anywhere in the part.
  assert.doesNotMatch(source, /[\u2190-\u21ff\u2300-\u23ff]/);
});

// The signs, as the source writes them: each name of the type, with its name and its drawing.
const names = [
  ...(/export type KeySign =([^;]+);/.exec(source)?.[1] ?? "").matchAll(
    /"(\w+)"/g,
  ),
].map((match) => match[1] ?? "");

test("every sign a tool needs is drawn, with a name a screen reader says", () => {
  assert.deepEqual(names, [
    "command",
    "shift",
    "option",
    "control",
    "enter",
    "backspace",
    "tab",
    "escape",
    "up",
    "down",
    "left",
    "right",
  ]);
  assert.equal(names.length, measures.sign.count);
  for (const name of names) {
    assert.match(
      source,
      new RegExp(
        `\\b${name}: \\{\\s*name: "[A-Z][a-z]+(?: arrow)?",\\s*mark: IconKey[A-Z][a-z]+,?\\s*\\}`,
      ),
      name,
    );
  }
});

// The marks of the signs in the set: each one's name and the Lucide icon it draws.
const signMarks = [
  ...icons.matchAll(
    /^export const (IconKey\w+) = function \1\(props: IconProps\) \{\s*return <(\w+) \{\.\.\.propsFrom\(propsMark, props\)\} \/>;/gm,
  ),
].map(([, name = "", icon = ""]) => ({ name, icon }));

// The grid Lucide draws on, which the set's box of 16 scales to.
const lucideSize = 24;

test("a sign is drawn in the box of the icons, with their stroke, clear of its edge", () => {
  const { box, stroke, giveBack } = measures.sign;
  // The props every mark shares hold the box and the stroke, and each sign takes them whole.
  assert.match(icons, new RegExp(`const sizeInSet = ${box};`));
  assert.match(icons, new RegExp(`const strokeInSet = ${stroke};`));
  assert.match(icons, new RegExp(`const lucideSize = ${lucideSize};`));
  assert.match(icons, /"size": sizeInSet,/);
  assert.match(
    icons,
    /"strokeWidth": \(strokeInSet \* lucideSize\) \/ sizeInSet,/,
  );
  assert.match(icons, /"strokeLinecap": "round",/);
  assert.match(icons, /"strokeLinejoin": "round",/);
  assert.equal(signMarks.length, measures.sign.count);
  for (const { name } of signMarks) {
    assert.match(source, new RegExp(`mark: ${name}\\b`), name);
  }
  // The box gives back its room at each side, so a key of one sign is a square.
  assert.ok(keyClasses.includes(`-mx-${giveBack / measures.unit}`));
  assert.ok(
    box - 2 * giveBack + 2 * measures.padding + 2 * measures.line <=
      measures.width,
  );
  // Every point of a drawing stays inside the grid of Lucide, clear of its edge by the half
  // stroke, so no sign is cut at the edge of its box.
  const edge = (stroke * lucideSize) / box / 2;
  const library = lucide as unknown as Record<string, ElementType>;
  for (const { name, icon } of signMarks) {
    const drawn = renderToStaticMarkup(createElement(library[icon] ?? "svg"));
    assert.match(
      drawn,
      new RegExp(`viewBox="0 0 ${lucideSize} ${lucideSize}"`),
    );
    assert.doesNotMatch(
      drawn,
      /<(?:circle|line|rect|polyline|polygon|ellipse)\b/,
    );
    const paths = [...drawn.matchAll(/ d="([^"]+)"/g)].map(
      ([, path = ""]) => path,
    );
    assert.ok(paths.length > 0, name);
    for (const path of paths) {
      let x = 0;
      let y = 0;
      for (const [, command = "", list = ""] of path.matchAll(
        /([MLHVZACSQmlhvzacsq])([^MLHVZACSQmlhvzacsq]*)/g,
      )) {
        const numbers = (list.match(/-?\d*\.?\d+/g) ?? []).map(Number);
        const relative = command === command.toLowerCase();
        const step = { m: 2, l: 2, h: 1, v: 1, a: 7, c: 6, s: 4, q: 4, z: 0 }[
          command.toLowerCase()
        ] as number;
        for (let at = 0; step > 0 && at < numbers.length; at += step) {
          const take = numbers.slice(at, at + step);
          const lower = command.toLowerCase();
          if (lower === "h") {
            x = (relative ? x : 0) + (take[0] ?? 0);
          } else if (lower === "v") {
            y = (relative ? y : 0) + (take[0] ?? 0);
          } else {
            x = (relative ? x : 0) + (take[step - 2] ?? 0);
            y = (relative ? y : 0) + (take[step - 1] ?? 0);
          }
          for (const point of [x, y]) {
            assert.ok(
              point >= edge && point <= lucideSize - edge,
              `${name}, ${path}: ${point}`,
            );
          }
        }
      }
    }
  }
});

test("inside a hint the line, the letters and the sign take the ground", () => {
  assert.ok(keyClasses.includes("in-data-[slot=hint-content]:border-ground"));
  assert.ok(keyClasses.includes("in-data-[slot=hint-content]:text-ground"));
  const hint = readFileSync(
    new URL("../source/components/hint.tsx", import.meta.url),
    "utf8",
  );
  assert.match(hint, /data-slot="hint-content"/);
  assert.match(hint, /\bbg-ink\b/);
});

// The hex of a role in one theme.
const hexOf = function hexOf(theme: (typeof themes)[number], role: string) {
  return resolveColor(themeDocument(theme), `role.${role}`).hex;
};

test("the letters reach 4.5 to one on the ground, in both themes", () => {
  for (const theme of themes) {
    const ratio = contrastRatio(hexOf(theme, "ink"), hexOf(theme, "ground"));
    assert.ok(
      ratio >= measures.contrast.letters,
      `${theme}: ${ratio.toFixed(2)}`,
    );
  }
});

test("inside a hint the letters and the line reach their contrast on the dark field, in both themes", () => {
  for (const theme of themes) {
    const ratio = contrastRatio(hexOf(theme, "ground"), hexOf(theme, "ink"));
    assert.ok(
      ratio >= measures.contrast.letters,
      `${theme} letters: ${ratio.toFixed(2)}`,
    );
    assert.ok(
      ratio >= measures.contrast.line,
      `${theme} line: ${ratio.toFixed(2)}`,
    );
  }
});

test("inside a highlighted row of a menu the letters and the line reach their contrast, in both themes", () => {
  assert.ok(
    keyClasses.includes("in-data-highlighted:border-electric-blue-fill-ink"),
  );
  assert.ok(
    keyClasses.includes("in-data-highlighted:text-electric-blue-fill-ink"),
  );
  for (const theme of themes) {
    const ratio = contrastRatio(
      hexOf(theme, "electric-blue-fill-ink"),
      hexOf(theme, "electric-blue-fill"),
    );
    assert.ok(
      ratio >= measures.contrast.letters,
      `${theme}: ${ratio.toFixed(2)}`,
    );
    assert.ok(ratio >= measures.contrast.line, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test("nothing in the key types a color, a shadow, an icon library or a size", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(source, /\bshadow-|\bring-|box-shadow/);
  assert.doesNotMatch(source, /lucide|react-icons|heroicons|phosphor|tabler/);
  assert.doesNotMatch(source, /\bsize\b/);
});
