import { test } from "node:test";

import {
  codeFiles,
  noBreach,
  piecesOf,
  sourceText,
  sourceFiles,
} from "./website.ts";

// The rules the tests of the design system hold for its parts hold for the files of the website
// too: no gradient, glow or shadow, no typed color, and no color of the Tailwind palette typed
// again. They read the strings of the code, where classes and styles stand, and leave out the
// sentences, which may say "no shadow". They also read the style sheet, without its comments.

// The strings that may hold a class or a style, and each line of the style sheet.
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
    file: "components/status-colors.tsx",
    sizes: ["text-[56px]", "text-[44px]", "text-[40px]"],
    reason:
      "The large letters on the field of each status, a step smaller on each narrower window.",
  },
  {
    file: "components/contrast-pairs.tsx",
    sizes: ["text-[56px]", "text-[44px]", "text-[40px]"],
    reason:
      "The large letters on the field of each pair, the same sizes as the fields of statuses.",
  },
  {
    file: "components/rule-list.tsx",
    sizes: ["text-[length:calc(1em*10/11)]"],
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
    sizes: ["text-[56px]", "text-[33cqi]"],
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
