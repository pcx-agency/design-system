import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { iconMeasures } from "../source/components/icon-measures.ts";

// The marks of the package, read from their source: a test can't run the component itself.
// Comments are cut away, so a note about a rule is not a breach.
const source = readFileSync(
  new URL("../source/components/icons.tsx", import.meta.url),
  "utf8",
);
const code = source.replace(/^\s*\/\/.*$/gm, "");

// Every file of code the package ships or runs, by its path from the package.
const codeFiles = ["source", "scripts"].flatMap((folder) =>
  readdirSync(new URL(`../${folder}/`, import.meta.url), {
    recursive: true,
  })
    .map(String)
    .filter((name) => /\.tsx?$/.test(name))
    .map((name) => `${folder}/${name}`),
);

// Each mark, with the Lucide icon it draws and the props it draws it with.
const marks = [
  ...code.matchAll(
    /^export const (Icon\w+) = function \1\(props: IconProps\) \{\s*return \(?\s*<(\w+)\s+\{\.\.\.propsFrom\((\w+), props\)\}/gm,
  ),
].map(([, name = "", icon = "", props = ""]) => ({ name, icon, props }));

test("the file of the marks is the one file of the package that imports Lucide", () => {
  assert.ok(codeFiles.includes("source/components/icons.tsx"));
  assert.deepEqual(
    codeFiles.filter((file) =>
      /from\s+["']lucide-react(?:\/[^"']*)?["']/.test(
        readFileSync(new URL(`../${file}`, import.meta.url), "utf8"),
      ),
    ),
    ["source/components/icons.tsx"],
  );
});

test("a part takes its marks only from the file of the marks", () => {
  const breaches = codeFiles
    .filter((file) => file !== "source/components/icons.tsx")
    .flatMap((file) =>
      [
        ...readFileSync(
          new URL(`../${file}`, import.meta.url),
          "utf8",
        ).matchAll(/import\s*\{([^}]*)\}\s*from\s*["']([^"']+)["']/g),
      ]
        .filter(([, names = ""]) => /\bIcon[A-Z]\w*/.test(names))
        .filter(([, , from = ""]) => from !== "./icons.tsx")
        .map(([, , from = ""]) => `${file}: takes a mark from ${from}`),
    );
  assert.deepEqual(breaches, []);
});

test("the file of the marks holds no drawing of its own", () => {
  assert.doesNotMatch(
    code,
    /<(?:svg|path|circle|line|rect|polyline|polygon|ellipse|g|use|defs)\b/,
  );
  assert.doesNotMatch(code, /\b(?:d|points|viewBox)=|"viewBox"|"d":/);
});

test("every mark the parts name is still exported, with its type of props", () => {
  assert.match(
    code,
    /^export type IconProps = Omit<SVGProps<SVGSVGElement>, "children">;/m,
  );
  assert.deepEqual(
    [...code.matchAll(/^export const (\w+) =/gm)].map(([, name]) => name),
    [
      "IconCheck",
      "IconChevron",
      "IconClose",
      "IconMore",
      "IconSearch",
      "IconPanel",
      "IconCalendar",
      "IconNewPage",
      "IconShare",
      "IconExport",
      "IconCopy",
      "IconInvite",
      "IconSettings",
      "IconGlobe",
      "IconBag",
      "IconFile",
      "IconPicture",
      "IconTerminal",
      "IconError",
      "IconWarning",
      "IconSuccess",
      "IconNote",
      "IconSignError",
      "IconSignWarning",
      "IconSignSuccess",
      "IconSignNote",
      "IconKeyCommand",
      "IconKeyShift",
      "IconKeyOption",
      "IconKeyControl",
      "IconKeyEnter",
      "IconKeyBackspace",
      "IconKeyTab",
      "IconKeyEscape",
      "IconKeyUp",
      "IconKeyDown",
      "IconKeyLeft",
      "IconKeyRight",
    ],
  );
  // Every one of them is a Lucide icon on the props of the set, and none takes more after them.
  assert.equal(marks.length, 38);
});

// The set draws a line of 1.5 on a grid of 16. A Lucide icon stands on a grid of 24, so a mark
// takes the set's line scaled to that grid, and the line scales with the size of the mark.
test("every mark draws the line of the set, in the current color, with round ends, hidden", () => {
  assert.match(code, /const strokeInSet = 1\.5;/);
  assert.match(code, /const sizeInSet = 16;/);
  assert.match(code, /const lucideSize = 24;/);
  assert.match(code, /"size": sizeInSet,/);
  assert.match(code, /"stroke": "currentColor",/);
  assert.match(
    code,
    /"strokeWidth": \(strokeInSet \* lucideSize\) \/ sizeInSet,/,
  );
  assert.match(code, /"strokeLinecap": "round",/);
  assert.match(code, /"strokeLinejoin": "round",/);
  assert.match(code, /"aria-hidden": true,/);
  // A line the part passes is on the grid of 16 too, and is scaled as the set's own line is.
  assert.match(
    code,
    /strokeWidth: \(Number\(strokeWidth\) \* lucideSize\) \/ sizeInSet,/,
  );
  // The line scales with the size, so no mark draws a line of fixed pixels.
  assert.doesNotMatch(code, /absoluteStrokeWidth/);
  // Only the signs of a status, alone in a tile, draw the heavier line.
  assert.deepEqual(
    marks.filter(({ props }) => props !== "propsMark").map(({ name }) => name),
    ["IconSignError", "IconSignWarning", "IconSignSuccess", "IconSignNote"],
  );
  assert.ok(marks.every(({ props }) => /^props(?:Mark|Sign)$/.test(props)));
});

// The marks of a status tell themselves apart by their sign, and no status is a triangle.
test("the marks of a status are four different icons, and none of them is a triangle", () => {
  const statuses = marks.filter(({ name }) =>
    /^Icon(?:Sign)?(?:Error|Warning|Success|Note)$/.test(name),
  );
  assert.equal(statuses.length, 8);
  for (const { name, icon } of statuses) {
    assert.doesNotMatch(icon, /Triangle|Octagon/, name);
  }
  const circled = statuses.filter(({ name }) => !name.startsWith("IconSign"));
  assert.equal(new Set(circled.map(({ icon }) => icon)).size, 4);
  assert.ok(circled.every(({ icon }) => /^Lucide(?:Circle|Info)/.test(icon)));
  // The sign of a note is the mark of exclamation turned over, so it reads as an i, and it is
  // the one sign drawn on the icon of another.
  const signs = statuses.filter(({ name }) => name.startsWith("IconSign"));
  assert.deepEqual(
    signs.map(({ icon }) => icon),
    [
      "LucideX",
      "LucideExclamationMark",
      "LucideCheck",
      "LucideExclamationMark",
    ],
  );
  assert.match(code, /style=\{\{ rotate: "180deg", \.\.\.props\.style \}\}/);
});

// The rule of the line: an icon comes in three sizes, and its line is fixed by its rendered
// size, 1.5 pixels at 16 and at 20, and 2 pixels at 24. The size comes from a class on the icon
// or on the part around it, so the stylesheet draws the rule: each icon is a container, and its
// shapes draw a line that no scale changes when the icon is one of the three sizes.
const stylesheet = readFileSync(
  new URL("../source/components.css", import.meta.url),
  "utf8",
).replace(/\/\*[\s\S]*?\*\//g, "");

test("the measures of an icon are the four sizes, each with its line and its class", () => {
  assert.deepEqual(iconMeasures.sizes, {
    tight: 12,
    small: 16,
    medium: 20,
    large: 24,
  });
  assert.deepEqual(iconMeasures.lines, {
    tight: 1.5,
    small: 1.5,
    medium: 1.5,
    large: 2,
  });
  assert.equal(iconMeasures.grid, 24);
  // An icon with no size class is the small size, and draws the set's line there.
  assert.equal(iconMeasures.size, iconMeasures.sizes.small);
  assert.match(code, new RegExp(`const sizeInSet = ${iconMeasures.size};`));
  assert.match(
    code,
    new RegExp(`const strokeInSet = ${iconMeasures.lines.small};`),
  );
  // A class of Tailwind counts in steps of 4 pixels.
  for (const [key, name] of Object.entries(iconMeasures.classes)) {
    const step = Number(/^size-(\d+)$/.exec(name)?.[1]);
    assert.equal(
      step * 4,
      iconMeasures.sizes[key as keyof typeof iconMeasures.sizes],
    );
  }
});

test("the stylesheet fixes the line of an icon at each of the four sizes, and nowhere else", () => {
  assert.match(
    stylesheet,
    /svg\.lucide \{\s*container-type: inline-size;\s*\}/,
  );
  const blocks = [
    ...stylesheet.matchAll(
      /@container ([^{]+)\{\s*svg\.lucide > \* \{\s*stroke-width: ([\d.]+)px;\s*vector-effect: non-scaling-stroke;\s*\}\s*\}/g,
    ),
  ];
  assert.equal(blocks.length, 2);
  // Each size the stylesheet names, with the line it draws there. A size is a range of one
  // pixel around it, so a size of 16 still matches when the browser lands half a pixel off.
  const drawn: Record<number, number> = {};
  for (const [, query = "", line = ""] of blocks) {
    const ranges = [
      ...query.matchAll(/\(([\d.]+)px <= width <= ([\d.]+)px\)/g),
    ];
    assert.ok(ranges.length > 0, query);
    for (const [, low = "", high = ""] of ranges) {
      assert.equal(Number(high) - Number(low), 1, query);
      drawn[Number(low) + 0.5] = Number(line);
    }
  }
  const { sizes, lines } = iconMeasures;
  assert.deepEqual(drawn, {
    [sizes.tight]: lines.tight,
    [sizes.small]: lines.small,
    [sizes.medium]: lines.medium,
    [sizes.large]: lines.large,
  });
  // The fixed line of a Lucide icon stands only in those two blocks: at any other size an icon
  // keeps the line it was given, scaled with it. The third is the line of a Motion icon, which
  // is no Lucide icon.
  assert.equal(stylesheet.match(/vector-effect/g)?.length, 3);
  assert.equal(stylesheet.match(/svg\.lucide > \* \{/g)?.length, 2);
});

// The tight places of the package, the only ones that draw an icon at the tight size, each with
// what it is. A record that no longer applies fails too, so the list stays true.
const tightPlaces: Record<string, string> = {
  "combo-box.tsx: IconClose size-3": "the cross in the button of a chip",
  "table.tsx: IconChevron size-3": "the two chevrons of a sort in a heading",
};

test("a part draws an icon at one of the four sizes, and the tight size only in a tight place", () => {
  const sizes = new Set(Object.values(iconMeasures.sizes));
  const folder = new URL("../source/components/", import.meta.url);
  const found = new Map<string, number>();
  for (const name of readdirSync(folder)) {
    if (!/\.tsx?$/.test(name) || name === "icons.tsx") continue;
    const text = readFileSync(new URL(name, folder), "utf8").replace(
      /^\s*\/\/.*$/gm,
      "",
    );
    // A size the part gives every icon in it, such as `[&_svg:not([class*='size-'])]:size-4`.
    // A size from a variable of the part counts as the step it is set to.
    for (const [, step = "", variable = ""] of text.matchAll(
      /\[&[_>]svg[^\s"`]*\]:size-(?:(\d+(?:\.\d+)?)|\((--[\w-]+)\))/g,
    )) {
      const steps =
        step === ""
          ? Number(
              new RegExp(`\\[${variable}:--spacing\\(([\\d.]+)\\)\\]`).exec(
                text,
              )?.[1],
            )
          : Number(step);
      found.set(`${name}: [&_svg]:size-${step || variable}`, steps * 4);
    }
    // A size an icon is given by its own class.
    for (const [, icon = "", step = ""] of text.matchAll(
      /<(Icon[A-Z]\w*)\b[^>]*?className="[^"]*\bsize-(\d+(?:\.\d+)?)\b/g,
    )) {
      found.set(`${name}: ${icon} size-${step}`, Number(step) * 4);
    }
  }
  assert.ok(found.size > 20);
  const { tight } = iconMeasures.sizes;
  const messages = [
    ...[...found]
      .filter(([, pixels]) => !sizes.has(pixels as 12 | 16 | 20 | 24))
      .map(
        ([place, pixels]) =>
          `${place}: draws an icon at ${pixels} pixels. Use 16, 20 or 24, or 12 in a tight place.`,
      ),
    ...[...found]
      .filter(
        ([place, pixels]) =>
          pixels === tight && !Object.hasOwn(tightPlaces, place),
      )
      .map(
        ([place]) =>
          `${place}: draws an icon at the tight size. Record the tight place, or use 16.`,
      ),
    ...Object.keys(tightPlaces)
      .filter((key) => found.get(key) !== tight)
      .map(
        (key) =>
          `${key}: recorded as a tight place, but it draws another size now.`,
      ),
  ];
  // A tight place takes the line of the stylesheet, so it passes no line of its own.
  for (const place of Object.keys(tightPlaces)) {
    const [file = "", icon = ""] = place.split(/: | /);
    const text = readFileSync(new URL(file, folder), "utf8");
    for (const [tag] of text.matchAll(
      new RegExp(`<${icon}\\b[^>]*?size-3[^>]*>`, "g"),
    )) {
      assert.doesNotMatch(tag, /strokeWidth/, place);
    }
  }
  assert.deepEqual(messages, []);
});
