import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { buttonClasses } from "../source/components/button-classes.ts";
import { buttonMeasures as measures } from "../source/components/button-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf, keyForShare, shareForKey } from "./source-classes.ts";

// The classes of the button, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/button.tsx", import.meta.url),
  "utf8",
);

const looks = ["default", "secondary", "outline", "ghost", "link"];

// A class that sets the color of the line around the button.
const lineColor = /^border-(transparent|ring|\(color:)/;

// A link takes the classes of the button without a merge. Two colors for one line would then
// stand on one element, and the stylesheet would pick one by its own order.
test("every look of the button names the color of its own line, and the base names none", () => {
  const base = baseOf(source);
  const baseNames = base.split(" ");
  assert.ok(
    baseNames.includes("border"),
    "the base sets the width of the line",
  );
  assert.deepEqual(
    baseNames.filter((name) => lineColor.test(name)),
    [],
  );
  for (const look of looks) {
    const [, classes = ""] =
      new RegExp(`\\b${look}:\\s*"([^"]+)"`).exec(source) ?? [];
    const colors = classes.split(" ").filter((name) => lineColor.test(name));
    assert.equal(colors.length, 1, `${look}: ${classes}`);
  }
});

const baseText = baseOf(source);
const base = baseText.split(" ");

test("the classes other parts take from the button are the button's own", () => {
  for (const classes of Object.values(buttonClasses)) {
    for (const name of classes.split(" ")) {
      assert.ok(base.includes(name), name);
    }
  }
});

const colorKeys = [
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
  "ink",
  "dark-ink",
  "light-ink",
];

// The classes of one entry of the variants, such as a look, in a block that starts at a key,
// such as the sizes: "default" is both a look and a size.
const entry = function entry(name: string, block = "variant: {"): string[] {
  const text = source.slice(source.indexOf(block));
  const [, classes = ""] =
    new RegExp(`(?:^|\\s)"?${name}"?:\\s*\\n?\\s*"([^"]+)"`, "m").exec(text) ??
    [];
  return classes.split(" ");
};

// The classes of one size.
const sizeOf = function sizeOf(name: string): string[] {
  return entry(name, "size: {");
};

// The pixels of the one class with this prefix, such as 40 for `h-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(
      `^${prefix.replaceAll("[", "\\[").replaceAll("]", "\\]")}-[\\d.]+$`,
    ).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

// The role behind each variable of each color, read from the classes.
const rolesOf = function rolesOf(key: string) {
  const roles: Record<string, string> = {};
  for (const [, name = "", role = ""] of entry(key, "color: {")
    .join(" ")
    .matchAll(/\[--button-([a-z-]+):var\(--role-([a-z-]+)\)\]/g)) {
    roles[name] = role;
  }
  return roles;
};

const sizes = ["small", "default", "large"] as const;

test("every size is the measures: its height, the room at its sides and beside an icon, its gap and its icon", () => {
  for (const size of sizes) {
    const classes = sizeOf(size);
    assert.equal(pixelsOf(classes, "h"), measures.heights[size], `${size} h`);
    assert.equal(pixelsOf(classes, "px"), measures.padding[size], `${size} px`);
    assert.equal(pixelsOf(classes, "gap"), measures.gap[size], `${size} gap`);
    for (const [side, icon] of [
      ["pl", "inline-start"],
      ["pr", "inline-end"],
    ] as const) {
      assert.equal(
        pixelsOf(classes, `has-data-[icon=${icon}]:${side}`),
        measures.beside[size],
        `${size} ${icon}`,
      );
    }
    assert.ok(
      classes.includes(
        `[&_svg:not([class*='size-'])]:size-${measures.icon[size] / measures.unit}`,
      ),
      `${size} icon`,
    );
    // Beside an icon the room is one unit of space less.
    assert.equal(measures.padding[size] - measures.beside[size], measures.unit);
  }
  assert.deepEqual(Object.values(measures.heights), [32, 40, 48]);
});

test("a button with only an icon is a square of the height of its size, with the icon of that size", () => {
  for (const [square, size] of [
    ["icon-small", "small"],
    ["icon", "default"],
    ["icon-large", "large"],
  ] as const) {
    const classes = sizeOf(square);
    assert.equal(pixelsOf(classes, "size"), measures.heights[size], square);
    assert.ok(
      classes.includes(
        `[&_svg:not([class*='size-'])]:size-${measures.icon[size] / measures.unit}`,
      ),
      square,
    );
  }
});

test("the button has the seven colors, each with a fill, a strong fill, the ink of the fill and its own ink", () => {
  for (const key of colorKeys) {
    assert.deepEqual(Object.keys(rolesOf(key)).sort(), [
      "fill",
      "fill-ink",
      "fill-strong",
      "ink",
    ]);
  }
  // A color of the brand takes its own roles, and the inks take the roles of their names.
  for (const key of colorKeys.slice(0, 4)) {
    assert.deepEqual(rolesOf(key), {
      "fill": `${key}-fill`,
      "fill-ink": `${key}-fill-ink`,
      "fill-strong": `${key}-fill-strong`,
      "ink": `${key}-ink`,
    });
  }
  assert.deepEqual(rolesOf("ink"), {
    "fill": "ink",
    "fill-ink": "ground",
    "fill-strong": "ink-strong",
    "ink": "ink",
  });
  for (const [key, other] of [
    ["dark-ink", "light-ink"],
    ["light-ink", "dark-ink"],
  ] as const) {
    assert.deepEqual(rolesOf(key), {
      "fill": key,
      "fill-ink": other,
      "fill-strong": `${key}-strong`,
      "ink": key,
    });
  }
});

test("the filled look reads the fill, and every quiet look reads the ink at the shares of the measures", () => {
  const filled = entry("default").join(" ");
  for (const name of [
    "bg-(color:--button-fill)",
    "text-(color:--button-fill-ink)",
    "hover:bg-(color:--button-fill-strong)",
  ]) {
    assert.ok(filled.split(" ").includes(name), name);
  }
  const { quiet, strong } = measures.washes;
  const quietLooks: Record<string, string[]> = {
    secondary: [
      `bg-(color:--button-ink)/${keyForShare(quiet)}`,
      `hover:bg-(color:--button-ink)/${keyForShare(strong)}`,
    ],
    outline: [
      `border-(color:--button-ink)/${keyForShare(measures.strength)}`,
      `hover:bg-(color:--button-ink)/${keyForShare(quiet)}`,
    ],
    ghost: [`hover:bg-(color:--button-ink)/${keyForShare(quiet)}`],
    link: ["hover:underline"],
  };
  for (const [look, names] of Object.entries(quietLooks)) {
    const classes = entry(look);
    assert.ok(classes.includes("text-(color:--button-ink)"), look);
    for (const name of names) {
      assert.ok(classes.includes(name), `${look}: ${name}`);
    }
  }
  // Every share of the ink the button draws is one of the measures.
  const shares = new Set(
    [...source.matchAll(/--button-ink\)\/(\w+)/g)].map((match) =>
      shareForKey(match[1] ?? ""),
    ),
  );
  assert.deepEqual(
    [...shares].sort((first, second) => first - second),
    [quiet, strong, measures.strength],
  );
});

test("the letters of every filled color reach AA on its fill and on its strong fill, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const hex = (role = "") => resolveColor(document, `role.${role}`).hex;
    for (const key of colorKeys) {
      const roles = rolesOf(key);
      for (const field of ["fill", "fill-strong"]) {
        const ratio = contrastRatio(hex(roles["fill-ink"]), hex(roles[field]));
        assert.ok(
          ratio >= 4.5,
          `${theme} ${key} on ${field}: ${ratio.toFixed(2)}`,
        );
      }
    }
  }
});

test("the default is the filled look in electric blue, at the default size", () => {
  assert.match(
    source,
    /defaultVariants:\s*\{\s*color: "electric-blue",\s*variant: "default",\s*size: "default",?\s*\}/,
  );
});

test("the touch target is an unseen box of the measures each way, centered on the button", () => {
  for (const name of [
    "relative",
    "pointer-coarse:after:absolute",
    "pointer-coarse:after:top-1/2",
    "pointer-coarse:after:left-1/2",
    "pointer-coarse:after:size-full",
    `pointer-coarse:after:min-h-${measures.touch / measures.unit}`,
    `pointer-coarse:after:min-w-${measures.touch / measures.unit}`,
    "pointer-coarse:after:-translate-1/2",
  ]) {
    assert.ok(base.includes(name), name);
  }
});

test("the focus outline, the line, the motion, the nudge and the disabled look are the button's, read from the classes", () => {
  for (const name of [
    "outline-focus",
    "focus-visible:outline-(length:--line-strong)",
    "focus-visible:outline-offset-focus",
    "border",
    layout.durations.motion.utility,
    "data-disabled:pointer-events-none",
    "data-disabled:opacity-50",
  ]) {
    assert.ok(base.includes(name), name);
  }
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.equal(measures.line, 1, "a class `border` draws one pixel");
  // The nudge is a pixel, and a button that opens a menu stays still.
  assert.equal(measures.nudge, 1);
  assert.ok(base.includes("active:not-aria-[haspopup]:translate-y-px"));
});

test("a button that waits keeps its full strength and the focus, takes no press and says it is busy", () => {
  // The fade of a button that can't be used stays, and the waiting button wins over it by
  // naming both states, so the order of the two rules never matters.
  assert.ok(base.includes("data-disabled:opacity-50"));
  assert.ok(base.includes("data-waiting:data-disabled:opacity-100"));
  assert.ok(base.includes("data-disabled:pointer-events-none"));
  assert.match(source, /isWaiting = false,/);
  assert.match(source, /data-waiting=\{isWaiting \? "" : undefined\}/);
  assert.match(source, /aria-busy=\{isWaiting \? true : undefined\}/);
  assert.match(source, /disabled=\{isWaiting \? true : disabled\}/);
  assert.match(
    source,
    /focusableWhenDisabled=\{isWaiting \? true : focusableWhenDisabled\}/,
  );
  // The button draws no spinner itself: the caller puts one in the place of the mark.
  assert.doesNotMatch(source, /spinner\.tsx/);
});

test("an icon takes no pointer and never shrinks, and says where it stands beside the words", () => {
  assert.ok(base.includes("[&_svg]:pointer-events-none"));
  assert.ok(base.includes("[&_svg]:shrink-0"));
  for (const size of sizes) {
    const classes = sizeOf(size).join(" ");
    assert.match(classes, /has-data-\[icon=inline-start\]:pl-/, size);
    assert.match(classes, /has-data-\[icon=inline-end\]:pr-/, size);
  }
});
