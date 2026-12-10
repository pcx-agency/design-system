import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import {
  codeFiles,
  noBreach,
  sourceText,
  website,
  wordsOf,
} from "./website.ts";

// The rules of a page say what the part does today, so a caller who follows them gets what they
// read. Each test below holds a sentence against the code that makes it true, so that a rule
// which the code does not back can't come back. The parts are read as text, from the folder of
// the design system.

const rulesFiles = codeFiles.filter((file) => file.endsWith("-rules.tsx"));

// The source of a part of the design system, as text.
const partText = function partText(name: string): string {
  return readFileSync(
    join(
      website,
      "../../packages/design-system/source/components",
      `${name}.tsx`,
    ),
    "utf8",
  );
};

// A number of pixels, milliseconds or percent typed in the words of a rule.
const measureTyped = /(?<![\w$])\d[\d,]* (?:pixels?|milliseconds|percent)\b/g;

// Typed measures that are no measure of a part, each with its file and its reason.
const knownMeasures: readonly { file: string; text: string; reason: string }[] =
  [
    {
      file: "components/input-rules.tsx",
      text: "16 pixels",
      reason: "the size under which a phone zooms the page, a rule of phones",
    },
    {
      file: "components/multi-line-input-rules.tsx",
      text: "16 pixels",
      reason: "the size under which a phone zooms the page, a rule of phones",
    },
    {
      file: "components/one-time-code-rules.tsx",
      text: "16 pixels",
      reason: "the size under which a phone zooms the page, a rule of phones",
    },
  ];

test("the folder holds rules to check", () => {
  noBreach(
    rulesFiles.length > 0 ? [] : ["No file of rules was found to check."],
  );
});

test("a rule reads every measure from the measures of its part", () => {
  noBreach(
    rulesFiles
      .flatMap(wordsOf)
      .flatMap(({ file, line, text }) =>
        [...text.matchAll(measureTyped)]
          .filter(
            ([found]) =>
              !knownMeasures.some(
                (known) => known.file === file && known.text === found,
              ),
          )
          .map(
            ([found]) =>
              `${file}:${line}: "${found}" is typed in a rule. Read it from the measures of the part.`,
          ),
      ),
  );
});

test("a ratio in a rule is written in words, never as an odd digit", () => {
  noBreach(
    rulesFiles.flatMap((file) =>
      [...sourceText(file).matchAll(/\$\{(?!inWords)[^}]*\} to one/g)].map(
        ([found]) =>
          `${file}: "${found}" prints a digit before "to one". Write the number with inWords.`,
      ),
    ),
  );
});

test("the rules of the Menu and the Menu bar say what a row that deletes does", () => {
  const menu = partText("menu");
  const menuBar = sourceText("components/menu-bar-rules.tsx");
  const menuRules = sourceText("components/menu-rules.tsx");
  noBreach([
    ...(menu.includes("deleting:") &&
    menuBar.includes("has no look in the Menu")
      ? [
          'components/menu-bar-rules.tsx: the Menu has a row with variant="deleting", which the bar takes too.',
        ]
      : []),
    ...(menu.includes("the caller asks before") &&
    !menuRules.includes("The tool puts it last")
      ? [
          "components/menu-rules.tsx: the place, the line and the question of a row that deletes are the tool's, not the Menu's.",
        ]
      : []),
  ]);
});

test("the rule of the Aspect ratio leaves object-cover to the picture", () => {
  const isCovered = partText("aspect-ratio").includes("*:object-cover");
  noBreach(
    !isCovered &&
      sourceText("components/aspect-ratio-rules.tsx").includes(
        "fills the box with object-cover",
      )
      ? [
          "components/aspect-ratio-rules.tsx: the part applies no object-cover, so the picture brings its own.",
        ]
      : [],
  );
});

test("the rules of the Skeleton leave the short wait to the tool", () => {
  const isDelayed = /setTimeout|delay/.test(partText("skeleton"));
  const rules = sourceText("components/skeleton-rules.tsx");
  noBreach([
    ...(!isDelayed && rules.includes("a skeleton appears only after")
      ? [
          "components/skeleton-rules.tsx: the part has no delay, so the tool shows the group after a short moment.",
        ]
      : []),
    ...(rules.includes("side by side")
      ? [
          "components/skeleton-rules.tsx: a skeleton takes the place of the real thing, never stands beside it.",
        ]
      : []),
  ]);
});

test("the Separator names the dash a person sees, half of its measure", () => {
  noBreach(
    ["components/separator-rules.tsx", "components/separator-opening.tsx"]
      .filter((file) =>
        /\$\{measures\.dash\} pixels(?: long|`)/.test(sourceText(file)),
      )
      .flatMap((file) => [
        `${file}: the measure of the dash holds the dash and its air. The dash is half of it.`,
      ]),
  );
});

test("the Label page dims the label inside something disabled, as the part does", () => {
  const isFromAncestor = partText("label").includes("in-data-disabled:");
  noBreach(
    isFromAncestor &&
      /its control is disabled/i.test(sourceText("components/label-looks.tsx"))
      ? [
          "components/label-looks.tsx: the label dims inside something marked disabled, not with its control.",
        ]
      : [],
  );
});

test("the caption of the Key counts the keys of its figure", () => {
  const opening = sourceText("components/key-opening.tsx");
  const keys = opening.match(/<Key[\s>]/g)?.length ?? 0;
  const counted = /caption="(\w+) keys/i.exec(opening)?.[1]?.toLowerCase();
  const words = ["zero", "one", "two", "three", "four", "five", "six"];
  noBreach(
    counted !== undefined && words.indexOf(counted) !== keys
      ? [
          `components/key-opening.tsx: the caption counts ${counted} keys over a figure of ${keys}.`,
        ]
      : [],
  );
});

test("the Slider names its thumb from a Field, where it stands in one", () => {
  noBreach(
    partText("slider").includes("Inside a `Field`, the label of the field") &&
      !sourceText("components/slider-rules.tsx").includes(
        "the label of its Field",
      )
      ? [
          "components/slider-rules.tsx: inside a Field the label names the thumb, and accessibleNames would override it.",
        ]
      : [],
  );
});

test("a part with a mark on its fill and no letters takes notes about its mark", () => {
  noBreach(
    [
      "components/check-data.ts",
      "components/radio-group-data.ts",
      "components/switch-data.ts",
    ]
      .filter((file) => /=\s*partColors;/.test(sourceText(file)))
      .map(
        (file) =>
          `${file}: the notes of partColors speak of letters. Take colorsForMark with the name of the mark.`,
      ),
  );
});

test("the code of the badge as a link hands over the render that makes it one", () => {
  noBreach(
    /<CopyButton code=\{`variant=/.test(sourceText("components/badge-link.tsx"))
      ? [
          "components/badge-link.tsx: the chip of a link gives the look, which makes nothing a link.",
        ]
      : [],
  );
});

test("the words of an example speak of the sample tool, not of the guidelines page", () => {
  noBreach(
    codeFiles
      .filter((file) => file.endsWith("-data.ts"))
      .flatMap(wordsOf)
      .filter(({ text }) => /further down this page/i.test(text))
      .map(
        ({ file, line }) =>
          `${file}:${line}: an example points at the guidelines page. Point at a place of the tool.`,
      ),
  );
});

test("the warning of the light theme is amber, as the owner named it", () => {
  noBreach(
    codeFiles
      .flatMap(wordsOf)
      .filter(({ text }) => /\bbrown\b/i.test(text))
      .map(
        ({ file, line }) =>
          `${file}:${line}: the warning ink of the light theme is amber on beige. Write "amber".`,
      ),
  );
});
