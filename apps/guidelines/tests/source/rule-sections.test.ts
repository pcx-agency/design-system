import { strict as assert } from "node:assert";
import { test } from "node:test";

import { layout } from "@pcx.agency/design-system/layout";
import { calendarMeasures } from "@pcx.agency/design-system/measures/calendar";
import { drawerMeasures } from "@pcx.agency/design-system/measures/drawer";
import { keyMeasures } from "@pcx.agency/design-system/measures/key";
import { navigationMenuMeasures } from "@pcx.agency/design-system/measures/navigation-menu";
import { resizableMeasures } from "@pcx.agency/design-system/measures/resizable";
import { tabsMeasures } from "@pcx.agency/design-system/measures/tabs";
import * as ts from "typescript";

import { rulePieces } from "../../components/rule-pieces.ts";

import {
  codeFiles,
  lineOf,
  nodesOf,
  noBreach,
  sourceText,
  treeOf,
} from "./website.ts";

// The Rules section that ends every page: how its list draws a code name, the line that opens
// it, and the rules of the three foundation pages, held against the numbers that make them true.

const rulesFiles = codeFiles.filter((file) => file.endsWith("-rules.tsx"));

// Every rule of a file: each string or template that stands in a list, with a value standing in
// for each value of a template.
const rulesOf = function rulesOf(
  file: string,
): { line: number; text: string }[] {
  return nodesOf(treeOf(file))
    .filter(
      (node) =>
        node.parent !== undefined && ts.isArrayLiteralExpression(node.parent),
    )
    .flatMap((node) => {
      if (
        ts.isStringLiteral(node) ||
        ts.isNoSubstitutionTemplateLiteral(node)
      ) {
        return [{ line: lineOf(node), text: node.text }];
      }
      if (ts.isTemplateExpression(node)) {
        const text = [
          node.head.text,
          ...node.templateSpans.map((span) => span.literal.text),
        ].join("value");
        return [{ line: lineOf(node), text }];
      }
      return [];
    });
};

test("a rule splits at its backticks, and what stands between two of them is code", () => {
  assert.deepEqual(
    rulePieces("An error is set with `aria-invalid` on the group."),
    [
      { text: "An error is set with ", isCode: false },
      { text: "aria-invalid", isCode: true },
      { text: " on the group.", isCode: false },
    ],
  );
  assert.deepEqual(rulePieces("`closeLabel` names it, or `aria-label`."), [
    { text: "closeLabel", isCode: true },
    { text: " names it, or ", isCode: false },
    { text: "aria-label", isCode: true },
    { text: ".", isCode: false },
  ]);
  assert.deepEqual(rulePieces("A rule with no code."), [
    { text: "A rule with no code.", isCode: false },
  ]);
});

test("no rule holds an odd count of backticks, so every code name is closed", () => {
  noBreach(
    rulesFiles.flatMap((file) =>
      rulesOf(file)
        .filter(({ text }) => text.split("`").length % 2 === 0)
        .map(
          ({ line }) =>
            `${file}:${line}: the rule opens a code name with a backtick and never closes it.`,
        ),
    ),
  );
});

// Whether a tree holds a Rules section with a line under its title, whatever the order of the
// attributes of the section.
const hasLineUnderRules = function hasLineUnderRules(
  tree: ts.SourceFile,
): boolean {
  return nodesOf(tree).some((node) => {
    if (!ts.isJsxOpeningElement(node) && !ts.isJsxSelfClosingElement(node)) {
      return false;
    }
    if (node.tagName.getText(tree) !== "Section") return false;
    const attributes = node.attributes.properties.filter(ts.isJsxAttribute);
    const named = (name: string) =>
      attributes.find((attribute) => attribute.name.getText(tree) === name);
    const title = named("title")?.initializer;
    return (
      title !== undefined &&
      ts.isStringLiteral(title) &&
      title.text === "Rules" &&
      named("text") !== undefined
    );
  });
};

test("the check of the line under the title reads the attributes in any order", () => {
  const sample = (code: string) =>
    ts.createSourceFile(
      "sample.tsx",
      code,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
  assert.equal(
    hasLineUnderRules(sample('<Section text="A line." title="Rules" />')),
    true,
  );
  assert.equal(
    hasLineUnderRules(
      sample('<Section title="Rules" id="rules" text="A line.">x</Section>'),
    ),
    true,
  );
  assert.equal(
    hasLineUnderRules(sample('<Section id="rules" title="Rules">x</Section>')),
    false,
  );
  assert.equal(
    hasLineUnderRules(
      sample('<Section id="usage" title="Usage" text="A line.">x</Section>'),
    ),
    false,
  );
});

// The title says what the section holds, so no line under it says it again.
test("every Rules section opens straight with its rules, with no line under its title", () => {
  noBreach(
    rulesFiles.flatMap((file) =>
      hasLineUnderRules(treeOf(file))
        ? [`${file}: the Rules section has a line under its title. Drop it.`]
        : [],
    ),
  );
});

// The foundation pages, each with the file of its rules.
const foundations = [
  { page: "app/cinematic/page.tsx", piece: "CinematicRules" },
  { page: "app/color/page.tsx", piece: "ColorRules" },
  { page: "app/devices/page.tsx", piece: "DevicesRules" },
  { page: "app/iconography/page.tsx", piece: "IconographyRules" },
  { page: "app/illustration/page.tsx", piece: "IllustrationRules" },
  { page: "app/layout/page.tsx", piece: "LayoutRules" },
  { page: "app/logo/page.tsx", piece: "LogoRules" },
  { page: "app/typography/page.tsx", piece: "TypeRules" },
];

test("each foundation page ends with its rules, and their link is the last of the page", () => {
  noBreach(
    foundations.flatMap(({ page, piece }) => {
      const text = sourceText(page);
      return [
        ...(/\{ id: "rules", name: "Rules" \},\n\];/.test(text)
          ? []
          : [
              `${page}: the link to the rules is not the last link of the page.`,
            ]),
        ...(new RegExp(`<${piece} />\\n\\s*</PageFrame>`).test(text)
          ? []
          : [`${page}: the rules are not the last section of the page.`]),
      ];
    }),
  );
});

test("the rule of space on the Layout page names a room that falls between two steps", () => {
  const rules = sourceText("components/layout-rules.tsx");
  noBreach([
    ...(rules.includes("Every step of space is a multiple")
      ? [
          "components/layout-rules.tsx: the room inside a small control is not a multiple of the unit. Speak of the steps of the scale.",
        ]
      : []),
    ...(keyMeasures.padding % layout.unit === 0
      ? [
          `components/layout-rules.tsx: the room of a Key, ${keyMeasures.padding} pixels, is a step of the scale now. Name another room that falls between two steps.`,
        ]
      : []),
    ...(layout.spaces.some((space) => space.pixels % layout.unit !== 0)
      ? [
          "components/layout-rules.tsx: a step of the space scale is not a multiple of the unit.",
        ]
      : []),
  ]);
});

test("the rule of lines on the Layout page names every line that is more than a hairline", () => {
  const strong = layout.lines.find((line) => line.key === "strong")?.pixels;
  const marks = [
    { name: "the line under the current tab", pixels: tabsMeasures.indicator },
    {
      name: "the line under the current page of the Navigation menu",
      pixels: navigationMenuMeasures.line,
    },
    { name: "the line under today", pixels: calendarMeasures.today.line },
  ];
  noBreach([
    ...(sourceText("components/layout-rules.tsx").includes(
      "Only a point and the focus outline are stronger",
    )
      ? [
          "components/layout-rules.tsx: the mark of what is current and a handle to drag are stronger than a hairline too.",
        ]
      : []),
    ...marks
      .filter(({ pixels }) => pixels !== strong)
      .map(
        ({ name, pixels }) =>
          `components/layout-rules.tsx: ${name} is ${pixels} pixels, not the strong line of ${strong}.`,
      ),
    ...(resizableMeasures.grip.thickness === drawerMeasures.handle.height
      ? []
      : [
          `components/layout-rules.tsx: the grip of the Resizable is ${resizableMeasures.grip.thickness} pixels thick and the handle of the Drawer ${drawerMeasures.handle.height}. Say both.`,
        ]),
  ]);
});

test("the rules of the Typography page tell the label style from the Label", () => {
  const rules = sourceText("components/type-rules.tsx");
  const label = sourceText(
    "../../packages/design-system/source/components/label.tsx",
  );
  const item = sourceText(
    "../../packages/design-system/source/components/item.tsx",
  );
  noBreach([
    ...(!label.includes("uppercase") && rules.includes('"Labels are small')
      ? [
          "components/type-rules.tsx: the Label of a field is not in capitals. Name the label style.",
        ]
      : []),
    ...(item.includes("font-semi-bold") &&
    rules.includes("the names of things are bold")
      ? [
          "components/type-rules.tsx: the name of an Item is semi-bold. Say which names are bold.",
        ]
      : []),
    ...(rules.includes("Color and Typography pages")
      ? [
          "components/type-rules.tsx: the file holds the rules of type only. The Color page has its own.",
        ]
      : []),
  ]);
});
