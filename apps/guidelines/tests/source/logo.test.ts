import assert from "node:assert/strict";
import { test } from "node:test";

import * as ts from "typescript";

import {
  constructLogo,
  logoMeasures,
} from "../../../../packages/design-system/source/logo.ts";
import { halves } from "../../components/pages.ts";

import {
  codeFiles,
  noBreach,
  nodesOf,
  sourceFiles,
  sourceText,
  treeOf,
} from "./website.ts";

// What the Logo page says of the mark is held to the pages that draw it, and the menus of the
// bar are held to the pages that exist.

// The pieces of the Logo page.
const pieces = codeFiles.filter((file) =>
  /^components\/logo(-[a-z-]+)?\.tsx$/.test(file),
);

// The number a piece of a file names, as written after the words of `before`.
const numberAfter = function numberAfter(file: string, before: RegExp) {
  const [, number = ""] =
    new RegExp(`${before.source}(\\d+(?:\\.\\d+)?)`).exec(sourceText(file)) ??
    [];
  return Number(number);
};

test("every page of the guidelines is in one half of the bar, and only once", () => {
  // A page of the guidelines is a folder of `app` with a page of its own, one level deep.
  const onDisk = sourceFiles
    .map((file) => /^app\/([a-z-]+)\/page\.tsx$/.exec(file)?.[1])
    .filter((name) => name !== undefined)
    .map((name) => `/${name}`)
    .toSorted();
  const linked = halves
    .flatMap((half) => half.pages.map((page) => page.path as string))
    .toSorted();
  assert.deepEqual(linked, onDisk);
});

// The heights of the mark on a page, as the file of the mark names them.
const heights = {
  topBar: numberAfter("components/logo.tsx", /topBar: /),
  foot: numberAfter("components/logo.tsx", /foot: /),
};

test("the top bar and the foot draw the mark at the heights the Placement section names", () => {
  assert.ok(
    heights.topBar > 0 && heights.foot > 0,
    "the heights are not written as numbers",
  );
  assert.ok(
    sourceText("components/top-bar.tsx").includes(
      `<Logo label="PCX" heightInLine={heights.topBar} />`,
    ),
    "the top bar does not draw the mark at its height in the bar",
  );
  assert.ok(
    sourceText("components/page-foot.tsx").includes(
      "<Logo heightInLine={heights.foot} ",
    ),
    "the foot does not draw the mark at its height in the foot",
  );
  const placement = sourceText("components/logo-placement.tsx");
  assert.ok(
    placement.includes("${heights.topBar} pixels high in the bar") &&
      placement.includes("${heights.foot} in the foot"),
    "the Placement section does not name the two heights",
  );
});

test("the Placement section draws the mark two and a half times its height on the page", () => {
  const placement = sourceText("components/logo-placement.tsx");
  assert.ok(placement.includes("Two and a half times its size"));
  assert.ok(placement.includes("scale-[2.5]"), "the links are not enlarged");
  assert.ok(placement.includes("const scale = 2.5;"));
  assert.ok(placement.includes("const drawn = height * scale;"));
  assert.ok(
    placement.includes("<Logo heightInLine={drawn} "),
    "the mark is not drawn as a page draws it in a line",
  );
  for (const [name, height] of Object.entries(heights)) {
    assert.ok(
      placement.includes(`<Measure height={heights.${name}} `),
      `the mark of the ${name} is not drawn`,
    );
    assert.ok(Number.isInteger(height * 2.5), `${name} is no whole pixel`);
  }
});

test("a mark in a line keeps the margin of its measures under it, and the Placement section draws it", () => {
  const mark = sourceText("components/logo.tsx");
  assert.ok(
    mark.includes("logoMeasures.lineMargin"),
    "the margin is not the margin of the measures of the mark",
  );
  assert.ok(
    mark.includes("marginBottom: marginInLine(heightInLine)"),
    "a mark in a line keeps no margin under it",
  );
  const placement = sourceText("components/logo-placement.tsx");
  assert.ok(
    placement.includes("style={{ height: marginInLine(drawn) }}"),
    "the Placement section does not draw the margin",
  );
  assert.ok(
    placement.includes("inBars(logoMeasures.lineMargin * bar)"),
    "the Placement section names the margin by hand",
  );
});

test("the Placement section draws the links of the bar from the list of pages", () => {
  const placement = sourceText("components/logo-placement.tsx");
  assert.ok(placement.includes("halves.map("));
  // A name of a half or of a page written by hand would stay when the bar changes.
  const names = halves.flatMap((half) => [
    half.name,
    ...half.pages.map((page) => page.name),
  ]);
  noBreach(
    names
      .filter((name) => new RegExp(`[">]\\s*${name}\\s*["<]`).test(placement))
      .map((name) => `the drawing writes "${name}" by hand.`),
  );
});

test("the small drawings of the Construction section stand in the middle of their windows", () => {
  const construction = sourceText("components/logo-construction.tsx");
  // The window of a small drawing keeps the same room on both sides of the mark, and the
  // same room over it as under it.
  const [, left = "", top = "", wider = "", higher = ""] =
    /const small: View = \{\s*left: -([\d.]+) \* bar,\s*top: -([\d.]+) \* bar,\s*width: width \+ ([\d.]+) \* bar,\s*height: height \+ ([\d.]+) \* bar,/.exec(
      construction,
    ) ?? [];
  assert.ok(Number(left) > 0 && Number(top) > 0, "the window is not found");
  assert.equal(Number(wider), Number(left) * 2, "the room at the two sides");
  assert.equal(Number(higher), Number(top) * 2, "the room over and under");
  // The close drawing stands around the gap between two round ends.
  assert.ok(
    construction.includes("left: gapRule.x - closeWidth / 2,") &&
      construction.includes("top: middle - closeHeight / 2,"),
    "the close drawing does not stand around the gap",
  );
  assert.ok(
    construction.includes("const gapRule = { x: width - logoMeasures.end };"),
    "the measure of the gap does not stand between the round ends",
  );
});

// The loop of the main drawing of the Construction section, as the stylesheet times it: its
// time in seconds, and the share of the loop at which a part that shows in its turn is gone.
const loop = function loop() {
  const sheet = sourceText("app/globals.css");
  const [, seconds = ""] =
    /--animate-turn: turn (\d+)s linear infinite backwards;/.exec(sheet) ?? [];
  const [, frames = ""] =
    /@keyframes turn \{([\s\S]*?)\n {2}\}/.exec(sheet) ?? [];
  const steps = [...frames.matchAll(/(\d+)% \{\s*opacity: (\d);/g)].map(
    ([, share, opacity]) => ({
      share: Number(share),
      opacity: Number(opacity),
    }),
  );
  return { seconds: Number(seconds), steps };
};

test("the circles of the Construction section show one at a time", () => {
  const { seconds, steps } = loop();
  // A part fades in, shows, fades out, and stays out for the rest of the loop.
  assert.deepEqual(
    steps.map((step) => step.opacity),
    [0, 1, 1, 0, 0],
  );
  const gone = steps[3]?.share ?? 0;
  assert.ok(seconds > 0 && gone > 0, "the loop is not written as numbers");
  // A part waits one turn after the part before it. A turn is as long as a part takes to
  // come and go, so no two parts show at once.
  const [, wait = ""] =
    /animation-delay:calc\(var\(--turn\)\*(\d+)ms\)/.exec(
      sourceText("components/logo-lines.ts"),
    ) ?? [];
  assert.equal(Number(wait), (seconds * 1000 * gone) / 100);
  // Every circle of the mark has its turn within one loop.
  const { circles } = constructLogo();
  assert.ok(circles.length * gone <= 100, "the loop is too short");
  // The drawing takes its turns from the construction, and names each turn to the stylesheet.
  const construction = sourceText("components/logo-construction.tsx");
  assert.ok(construction.includes("const turns = pieces.flatMap("));
  assert.ok(
    construction.includes('return { "--turn": index } as CSSProperties;'),
  );
});

test("the Construction drawing stands still on paper and for reduced motion", () => {
  const sheet = sourceText("app/globals.css");
  assert.match(
    sheet,
    /@custom-variant moving \{\s*@media screen and \(prefers-reduced-motion: no-preference\) \{\s*@slot;/,
  );
  assert.match(
    sheet,
    /@custom-variant still \{\s*@media print, \(prefers-reduced-motion: reduce\) \{\s*@slot;/,
  );
  // The loop runs only where the drawing may move, and nothing hides a part where it stands
  // still but the parts that only the loop needs.
  noBreach(
    codeFiles
      .filter((file) => /(?<!moving:)animate-turn/.test(sourceText(file)))
      .map((file) => `${file}: the loop runs where the drawing stands still.`),
  );
  const construction = sourceText("components/logo-construction.tsx");
  // Standing still, the drawing names its two sizes of circle, and the toggle leaves.
  assert.ok(construction.includes("whitespace-nowrap moving:hidden"));
  assert.match(construction, /<Toggle[^>]*className="still:hidden"/);
});

test("a reader can hold the loop of the Construction drawing", () => {
  const construction = sourceText("components/logo-construction.tsx");
  // A loop that runs on its own for more than five seconds needs a way to pause it.
  assert.ok(loop().seconds > 5);
  assert.match(construction, /<Toggle[^>]*aria-label="Pause the drawing"/);
  assert.ok(construction.includes('<div className="group/drawing">'));
  assert.ok(
    sourceText("components/logo-lines.ts").includes(
      "group-has-data-pressed/drawing:[animation-play-state:paused]",
    ),
    "a pressed toggle does not hold the loop",
  );
});

test("no picture of the Logo page holds a control", () => {
  // Assistive technology reads a picture as one thing, so a control inside it is out of reach.
  noBreach(
    pieces.flatMap((file) =>
      nodesOf(treeOf(file))
        .filter(
          (node): node is ts.JsxElement =>
            ts.isJsxElement(node) &&
            node.openingElement.attributes.properties.some(
              (property) =>
                ts.isJsxAttribute(property) &&
                property.name.getText() === "role" &&
                property.initializer?.getText() === '"img"',
            ),
        )
        .filter((picture) =>
          /<(?:Toggle|Button|button|a|input|select)\b/.test(picture.getText()),
        )
        .map(() => `${file}: a picture holds a control.`),
    ),
  );
});

test("the Construction section names its circles by radius, and its gap in round ends", () => {
  const construction = sourceText("components/logo-construction.tsx");
  // Counted in bars, a radius of the mark ends in 5. Across, the large circle is an odd number.
  assert.ok(
    construction.includes(
      "detail: `Radius of ${inBars(logoMeasures.large).toLowerCase()}`",
    ),
  );
  assert.ok(
    construction.includes(
      "detail: `Radius of ${inBars(logoMeasures.small).toLowerCase()}`",
    ),
  );
  assert.ok(
    construction.includes("const endsInGap = logoMeasures.gap / across;"),
  );
  assert.ok(
    construction.includes(
      "const gapInEnds = `${inWords(endsInGap)} round ends`;",
    ),
  );
  assert.ok(!construction.includes("inBars(logoMeasures.gap)"));
});

test("the Misuse section is written, and draws nothing", () => {
  assert.doesNotMatch(
    sourceText("components/logo-misuse.tsx"),
    /<Logo|LogoIcon|FlatMark|<svg|<path|<img|<Image/,
  );
});

// A measure of the mark, as the package writes it.
const measureOf = function measureOf(name: string) {
  return numberAfter(
    "../../packages/design-system/source/logo.ts",
    new RegExp(`\\b${name}: `),
  );
};

test("the App icon section draws the icon enlarged, never at its size in a tab", () => {
  const section = sourceText("components/logo-app-icon.tsx");
  const sizes = [...section.matchAll(/<LogoIcon size=\{([^}]+)\}/g)].map(
    ([, size = ""]) => size,
  );
  assert.deepEqual(sizes, ["iconSizes.appIcon", "iconSizes.tab * scaleInTab"]);
  assert.ok(section.includes("${inWords(scaleInTab)} times its size"));
});

test("the mark in every icon of the page is as high as its smallest height", () => {
  const icon = "components/logo-icon.tsx";
  // The mark fills the icon less its room at each side, and keeps its proportion.
  const room = measureOf("iconRoom");
  assert.equal(room, logoMeasures.iconRoom, "the room is not read whole");
  const side = measureOf("width") + room * measureOf("bar") * 2;
  const share = measureOf("height") / side;
  const smallest = measureOf("smallest");
  const drawn = {
    "a browser tab":
      numberAfter(icon, /tab: /) * numberAfter(icon, /scaleInTab = /),
    "a home screen": numberAfter(icon, /appIcon: /),
  };
  assert.ok(share > 0 && smallest > 0, "the measures are not numbers");
  for (const [place, size] of Object.entries(drawn)) {
    assert.ok(
      size * share >= smallest,
      `in ${place} the mark is ${size * share} pixels high, under ${smallest}`,
    );
  }
});

test("the icons take the corners of the design system", () => {
  const section = sourceText("components/logo-app-icon.tsx");
  // The icon of a tab takes the corner of a control, and the icon of a home screen the
  // corner of a field. The measured icon is a home screen icon in line.
  assert.match(
    section,
    /rounded-control">\s*<LogoIcon size=\{iconSizes\.tab \* scaleInTab\}/,
  );
  assert.match(
    section,
    /rounded-field">\s*<LogoIcon size=\{iconSizes\.appIcon\}/,
  );
  // A step of space of 45 is the 180 pixels of a home screen icon.
  assert.ok(section.includes("size-45 overflow-hidden rounded-field"));
  // The file of a tab rounds its own corners. A phone rounds the file of a home screen.
  assert.ok(sourceText("app/icon.tsx").includes("isRounded"));
  assert.ok(!sourceText("app/apple-icon.tsx").includes("isRounded"));
  assert.ok(
    sourceText("components/logo-icon.tsx").includes('radius.key === "control"'),
    "the corner of the file is not the corner of a control",
  );
});

test("the drawings of the Logo page name every measure of the mark in bars", () => {
  // A measure written by hand would stay when the construction changes.
  noBreach(
    pieces.flatMap((file) =>
      [
        ...sourceText(file).matchAll(
          /["`>]((?:[A-Z][a-z]+)(?: and a (?:half|quarter|third))? bars?)["`<]/g,
        ),
      ].map(([, words = ""]) => `${file}: "${words}" is written by hand.`),
    ),
  );
  for (const file of [
    "components/logo-construction.tsx",
    "components/logo-clear-space.tsx",
    "components/logo-opening.tsx",
  ]) {
    assert.ok(sourceText(file).includes("inBars("), `${file} names none`);
  }
});

test("no page draws the mark under its smallest height", () => {
  const smallest = numberAfter(
    "../../packages/design-system/source/logo.ts",
    /smallest: /,
  );
  assert.ok(smallest > 0, "the smallest height is not written as a number");
  noBreach(
    codeFiles.flatMap((file) =>
      [
        ...sourceText(file).matchAll(
          /<Logo\b[^>]*?className=[{"`]([^>]*?)\/?>/g,
        ),
      ]
        .flatMap(([, classes = ""]) => [
          ...classes.matchAll(/(?<![\w:-])h-(?:\[(\d+)px\]|(\d+(?:\.\d+)?))/g),
        ])
        .map(([, pixels, steps]) => Number(pixels ?? Number(steps) * 4))
        .filter((height) => height < smallest)
        .map(
          (height) =>
            `${file}: the mark is drawn ${height} pixels high, under its smallest height of ${smallest}.`,
        ),
    ),
  );
  // A mark in a line takes one of the heights of the mark, or that height enlarged.
  noBreach([
    ...Object.entries(heights)
      .filter(([, height]) => height < smallest)
      .map(
        ([name, height]) =>
          `components/logo.tsx: the mark of the ${name} is ${height} pixels high, under its smallest height of ${smallest}.`,
      ),
    ...codeFiles.flatMap((file) =>
      [...sourceText(file).matchAll(/heightInLine=\{([^}]*)\}/g)]
        .filter(
          ([, value = ""]) => !/^(heights\.(topBar|foot)|drawn)$/.test(value),
        )
        .map(
          ([, value]) =>
            `${file}: a mark in a line is ${value} high, which is none of the heights of the mark.`,
        ),
    ),
  ]);
});

test("the pieces of the Logo page draw no gradient, no glow, no shadow and no blur", () => {
  noBreach(
    pieces.flatMap((file) =>
      [
        ...sourceText(file).matchAll(
          /(?<![\w-])(?:bg-(?:linear|radial|conic|gradient)|(?:drop-|inset-|text-)?shadow|blur|from-|via-)[\w/[\]().-]*/g,
        ),
      ]
        // The rules say "no shadow" in words, which is not a class.
        .filter(([found]) => /[-[]/.test(found))
        .map(
          ([found]) => `${file}: "${found}" draws what the mark never takes.`,
        ),
    ),
  );
});
