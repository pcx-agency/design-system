import { strict as assert } from "node:assert";
import { test } from "node:test";

import * as ts from "typescript";

import {
  codeFiles,
  lineOf,
  noBreach,
  nodesOf,
  piecesOf,
  sourceText,
  sourceFiles,
  treeOf,
} from "./website.ts";

// The rules the tests of the design system hold for its parts hold for the files of the website
// too: no gradient, glow or shadow, no typed color, and no color of the Tailwind palette typed
// again. They read the strings of the code, where classes and styles stand, and leave out the
// sentences, which may say "no shadow". They also read the stylesheet, without its comments.

// The strings that may hold a class or a style, and each line of the stylesheet.
const codeStrings = [
  ...codeFiles.flatMap(piecesOf).filter((piece) => !piece.isProse),
  ...sourceFiles
    .filter((name) => name.endsWith(".css"))
    .flatMap((file) =>
      // A comment turns to spaces, so each line keeps its number.
      sourceText(file)
        .replaceAll(/\/\*[\s\S]*?\*\//g, (comment) =>
          comment.replaceAll(/[^\n]/g, " "),
        )
        .split("\n")
        .map((text, index) => ({ file, line: index + 1, text })),
    ),
];

// Each match of a pattern in the strings, as a line that names the file, says what was found,
// and says what to do.
const found = function found(pattern: RegExp, instead: string): string[] {
  const global = new RegExp(
    pattern.source,
    `${pattern.flags.replace("g", "")}g`,
  );
  return codeStrings.flatMap(({ file, line, text }) =>
    [...text.matchAll(global)].map(
      ([match]) => `${file}:${line}: "${match.trim()}". ${instead}`,
    ),
  );
};

// The text of a class starts after a space, a quote or the colon of a variant.
const classStart = "(?:^|[\\s\"'`:!(\\[])";

const palette = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
];

// The typed sizes of text that stand today, each with its file and its reason. A size of text
// comes from the type scale of the theme. Each of these is a figure larger than a title and
// smaller than a display, or one sized to its own box, and none of the scale fits it.
const sizesTyped: readonly {
  file: string;
  sizes: readonly string[];
  reason: string;
}[] = [
  {
    file: "components/brand-core-voice.tsx",
    sizes: [
      "text-[clamp(22px,2.4vw,34px)]",
      "text-[clamp(24px,3.2vw,46px)]",
      "text-[clamp(32px,4.5vw,66px)]",
      "text-[clamp(20px,2vw,28px)]",
      "text-[clamp(34px,5.4vw,80px)]",
      "text-[clamp(76px,12.5vw,184px)]",
      "text-[clamp(48px,8vw,104px)]",
    ],
    reason:
      "The Brand core page, which shows each tone at the size it speaks at, from a quiet line to the large words of each speaker.",
  },
  {
    file: "components/brand-core-origin.tsx",
    sizes: [
      "text-[clamp(44px,6vw,92px)]",
      "text-[clamp(34px,4.2vw,62px)]",
      "text-[clamp(26px,3.5vw,52px)]",
      "text-[clamp(120px,14vw,200px)]",
      "text-[clamp(72px,16vw,112px)]",
    ],
    reason:
      "The story of the Brand core page: its date, its two works, its turn and the three letters of the name, each between a title and a display.",
  },
  {
    file: "components/marker-forms.tsx",
    sizes: ["text-[clamp(34px,4.6vw,62px)]", "text-[clamp(72px,8vw,120px)]"],
    reason:
      "The tight and square forms of the Marker, each shown in the large type it is made for, between a title and a display.",
  },
  {
    file: "components/type-marker.tsx",
    sizes: ["text-[clamp(34px,4.6vw,62px)]", "text-[clamp(72px,8vw,120px)]"],
    reason:
      "The same two forms of the Marker on the Typography page, at the sizes of the Marker page, so the two pages match.",
  },
  {
    file: "components/brand-core-architecture.tsx",
    sizes: ["text-[min(24cqi,220px)]", "text-[clamp(24px,2.4vw,34px)]"],
    reason:
      "PCX sized to the width of its panel, and the names under it, a step larger than a heading.",
  },
  {
    file: "components/brand-core-about.tsx",
    sizes: ["text-[clamp(24px,3.2vw,46px)]"],
    reason:
      "The paragraph about PCX, set large over the full width as the one object of its block.",
  },
  {
    file: "components/brand-core-positioning.tsx",
    sizes: ["text-[clamp(22px,3.6vw,52px)]"],
    reason:
      "The positioning line of the Brand core page, set large as its statement.",
  },
  {
    file: "components/brand-core-principles.tsx",
    sizes: ["text-[clamp(30px,4.6vw,68px)]", "text-[clamp(32px,3.6vw,52px)]"],
    reason:
      "The names of the design principles and the large line of the principles, between a title and a display.",
  },
  {
    file: "components/brand-core-values.tsx",
    sizes: ["text-[clamp(34px,4.6vw,68px)]"],
    reason: "The names of the four values, between a title and a display.",
  },
  {
    file: "components/contrast-tile.tsx",
    sizes: ["text-[56px]", "text-[44px]", "text-[40px]"],
    reason:
      "The large letters on the field of each pair and of each status, a step smaller on each narrower window.",
  },
  {
    file: "components/rule-list.tsx",
    sizes: ["text-[0.92em]"],
    reason:
      "A code name in a rule, sized so its small letters stand as tall as the words around it.",
  },
  {
    file: "components/layout-opening.tsx",
    sizes: ["text-[66cqi]"],
    reason:
      "The unit of space in the figure of the opening, sized to the width of its box.",
  },
  {
    file: "components/frame-widths.tsx",
    sizes: ["text-[min(64px,30cqi)]", "text-[min(48px,30cqi)]", "text-[32px]"],
    reason: "The width in the small drawing of a window, sized to the drawing.",
  },
  {
    file: "components/type-weights.tsx",
    sizes: ["text-[56px]", "text-[32cqi]"],
    reason:
      "The read-out of the chosen weight, and the specimen that fills the width of its stage.",
  },
  {
    file: "components/space-steps.tsx",
    sizes: ["text-[56px]"],
    reason:
      "The read-out of the chosen step of space, the size of the read-out of a weight.",
  },
];

// A size of text in square brackets: a class that starts with `text-[`, unless it names a color.
const textSize = /(?<![\w-])text-\[(?!color:|var\()[^\]\s]+\]/g;

test("no file of the website has a gradient, a glow or a shadow", () => {
  const classes = new RegExp(
    `${classStart}(?:shadow(?=[\\s"'\`-]|$)|shadow-|drop-shadow|bg-gradient|bg-linear|bg-radial|bg-conic|(?:from|via|to)-[a-z(\\[#]|blur(?=[\\s"'\`-]|$))\\S*`,
  );
  noBreach([
    ...found(
      classes,
      "Take it out: the brand has no gradient, glow or shadow.",
    ),
    ...found(
      /linear-gradient\(|radial-gradient\(|conic-gradient\(|box-shadow|text-shadow/,
      "Take it out: the brand has no gradient, glow or shadow.",
    ),
  ]);
});

test("no file of the website types a color", () => {
  noBreach([
    ...found(
      /(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/i,
      "Use a color token of the theme.",
    ),
    ...found(
      /\b(?:rgba?|hsla?|oklch|oklab|lab)\(/,
      "Use a color token of the theme.",
    ),
  ]);
});

test("no file of the website retypes a color of the Tailwind palette", () => {
  noBreach(
    found(
      new RegExp(
        `(?:^|[^a-z])(?:${palette.join("|")})-(?:50|[1-9]00|950)(?!\\d)`,
      ),
      "Use the class of the theme that names the color.",
    ),
  );
});

// The families a file types in a style, as `fontFamily` in an object, with the name bare or
// quoted. The strings alone don't show them, since the name of the property stands outside them.
const familiesOutsideTokens = function familiesOutsideTokens(
  tree: ts.SourceFile,
): ts.PropertyAssignment[] {
  return nodesOf(tree).filter(
    (node): node is ts.PropertyAssignment =>
      ts.isPropertyAssignment(node) &&
      (ts.isIdentifier(node.name) || ts.isStringLiteral(node.name)) &&
      node.name.text === "fontFamily" &&
      !(
        ts.isStringLiteralLike(node.initializer) &&
        node.initializer.text.startsWith("var(--font-")
      ),
  );
};

test("the check of a typed family reads a family in a style", () => {
  const sample = (code: string) =>
    ts.createSourceFile(
      "sample.tsx",
      code,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
  assert.equal(
    familiesOutsideTokens(sample('<p style={{ fontFamily: "Arial" }} />'))
      .length,
    1,
  );
  assert.equal(
    familiesOutsideTokens(sample("const style = { fontFamily: `Arial` };"))
      .length,
    1,
  );
  assert.equal(
    familiesOutsideTokens(sample('const style = { "fontFamily": "Arial" };'))
      .length,
    1,
  );
  assert.equal(
    familiesOutsideTokens(
      sample('const style = { fontFamily: "var(--font-mono)" };'),
    ).length,
    0,
  );
});

// A family and a weight come from the tokens, through `font-sans`, `font-mono`, the weights of the
// theme or a text style. The one place a family is named is the face of Gilroy, which the
// stylesheet of the website declares, because its files stay out of the package.
test("no file of the website types a font", () => {
  const faces = (text: string, file: string) =>
    file === "app/globals.css" && /font-family:\s*"Gilroy";/.test(text);
  noBreach([
    ...found(
      new RegExp(`${classStart}font-\\[`),
      "Use a font utility of the theme, such as font-sans, font-mono or a weight.",
    ),
    ...codeFiles.flatMap((file) =>
      familiesOutsideTokens(treeOf(file)).map(
        (node) =>
          `${file}:${lineOf(node)}: "${node.getText()}". Use var(--font-sans) or var(--font-mono).`,
      ),
    ),
    ...codeStrings
      .filter(
        ({ file, text }) =>
          /font-family\s*:(?!\s*(?:var\(--font-|inherit))/.test(text) &&
          !faces(text, file),
      )
      .map(
        ({ file, line, text }) =>
          `${file}:${line}: "${text.trim()}". Use var(--font-sans) or var(--font-mono).`,
      ),
  ]);
});

test("every typed size of text stands on the list, with its reason", () => {
  const breaches = codeStrings.flatMap(({ file, line, text }) =>
    [...text.matchAll(textSize)]
      .filter(
        ([size]) =>
          !sizesTyped.some(
            (known) => known.file === file && known.sizes.includes(size),
          ),
      )
      .map(
        ([size]) =>
          `${file}:${line}: "${size}" types a size of text. Use a size of the type scale, such as text-title or text-display.`,
      ),
  );
  const stale = sizesTyped.flatMap(({ file, sizes }) =>
    sizes
      .filter(
        (size) =>
          !codeStrings.some(
            (piece) =>
              piece.file === file &&
              [...piece.text.matchAll(textSize)].some(
                ([typed]) => typed === size,
              ),
          ),
      )
      .map(
        (size) =>
          `${file}: "${size}" is gone from it. Take it out of sizesTyped in tests/source/looks.test.ts.`,
      ),
  );
  noBreach([...breaches, ...stale]);
});

// What the package names, the website writes by that name: the time of a motion, the offset of
// the focus outline and the strengths of a wash and of a line. A number typed in their place
// would stay behind when the package changes the measure.
const numberForStrength =
  /(?<![\w-])(?:bg|text|border|outline|fill|stroke)-[a-z-]+\/(?:10|16|40)(?![\w-])/;

test("no file of the website types a time, an offset or a strength the package names", () => {
  const strengths = codeStrings.flatMap(({ file, line, text }) =>
    [...text.matchAll(new RegExp(numberForStrength.source, "g"))].map(
      ([match]) =>
        `${file}:${line}: "${match}". Write the name of the strength: quiet, strong or line.`,
    ),
  );
  noBreach([
    ...found(
      /(?<![\w-])duration-\d+(?![\w-])/,
      "Write duration-motion or duration-slide, the times of the package.",
    ),
    ...found(
      /(?<![\w-])outline-offset-3(?![\w-])/,
      "Write outline-offset-focus, the offset of the package.",
    ),
    ...strengths,
  ]);
});
