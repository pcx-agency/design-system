import assert from "node:assert/strict";
import { test } from "node:test";

import { buttonMeasures } from "@pcx-agency/design-system/measures/button";
import { iconMeasures } from "@pcx-agency/design-system/measures/icon";
import { inputGroupMeasures } from "@pcx-agency/design-system/measures/input-group";
import { menuMeasures } from "@pcx-agency/design-system/measures/menu";
import * as ts from "typescript";

import {
  codeFiles,
  importsOf,
  lineOf,
  noBreach,
  nodesOf,
  sourceText,
  treeOf,
} from "./website.ts";

// The Iconography page: four blocks, its numbers from the measures of an icon in the package,
// no icon larger than the large size, and rules in words only.

const page = "app/iconography/page.tsx";
const measuresFile = "components/iconography-data.ts";

// The pieces of the page, and the case they share with the Spinner page.
const pieces = codeFiles.filter((file) =>
  /^components\/iconography-[a-z-]+\.tsx?$/.test(file),
);
const pageFiles = [page, ...pieces, "components/stage-case.tsx"];

// The names of the elements a file draws, in the order of the file.
const elementsOf = function elementsOf(file: string): string[] {
  return nodesOf(treeOf(file)).flatMap((node) =>
    ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node)
      ? [node.tagName.getText()]
      : [],
  );
};

test("the page has exactly four blocks: the opening, the sizes, the parts in use and the rules", () => {
  const frame = nodesOf(treeOf(page)).find(
    (node): node is ts.JsxElement =>
      ts.isJsxElement(node) &&
      node.openingElement.tagName.getText() === "PageFrame",
  );
  assert.ok(frame);
  // The band of hatch between the opening and the first block is a line, not a block.
  assert.deepEqual(
    frame.children
      .filter((child) => ts.isJsxSelfClosingElement(child))
      .map((child) => child.tagName.getText()),
    [
      "IconographyOpening",
      "Band",
      "IconographySizes",
      "IconographyInUse",
      "IconographyRules",
    ],
  );
  assert.equal(
    frame.children.filter((child) => ts.isJsxElement(child)).length,
    0,
  );
  const links = [...sourceText(page).matchAll(/\{ id: "([a-z-]+)"/g)].map(
    ([, id]) => id,
  );
  assert.deepEqual(links, ["sizes", "in-use", "rules"]);
  // Each block after the opening is one section with the id of its link.
  const ids = pieces.flatMap((file) =>
    [...sourceText(file).matchAll(/<Section\s+id="([a-z-]+)"/g)].map(
      ([, id]) => id,
    ),
  );
  assert.deepEqual(ids.toSorted(), links.toSorted());
});

test("no file of the page imports Lucide: its icons come from the package and the story", () => {
  noBreach(
    pageFiles
      .filter((file) =>
        importsOf(file).some((name) => name.startsWith("lucide")),
      )
      .map(
        (file) =>
          `${file}: imports Lucide. Take the icon from @pcx-agency/design-system/components/icons.`,
      ),
  );
});

test("the sizes, lines and gaps of the page come from one measures file, true to the package", () => {
  assert.ok(
    importsOf(measuresFile).includes("@pcx-agency/design-system/measures/icon"),
  );
  // The measures are the ones the stylesheet of the components draws.
  const stylesheet = sourceText(
    "../../packages/design-system/source/components.css",
  );
  for (const key of ["tight", "small", "medium", "large"] as const) {
    const size = iconMeasures.sizes[key];
    const block = new RegExp(
      `@container [^{]*\\(${size - 0.5}px <= width <= ${size + 0.5}px\\)[^{]*\\{\\s*svg\\.lucide > \\* \\{\\s*stroke-width: ${iconMeasures.lines[key]}px;`,
    );
    assert.match(stylesheet, block, `${size} pixels`);
  }
  // The rules name one gap for a default button, a field and a row of a menu.
  assert.equal(inputGroupMeasures.room, buttonMeasures.gap.default);
  assert.equal(menuMeasures.row.gap, buttonMeasures.gap.default);
  // No other piece of the page writes a size, a line or a gap of its own: no measure in pixels
  // but the box of a picture in brackets, no size class, and none of the numbers of the four
  // sizes or their lines, in its words or its classes.
  const numbers = [
    ...Object.values(iconMeasures.sizes),
    ...Object.values(iconMeasures.lines),
    buttonMeasures.gap.default,
  ].map(String);
  noBreach(
    pageFiles
      .filter((file) => file !== measuresFile)
      .flatMap((file) =>
        nodesOf(treeOf(file))
          .filter(
            (node) =>
              ts.isStringLiteral(node) ||
              ts.isNoSubstitutionTemplateLiteral(node) ||
              ts.isTemplateHead(node) ||
              ts.isTemplateMiddle(node) ||
              ts.isTemplateTail(node) ||
              ts.isJsxText(node),
          )
          .filter((node) => !ts.isImportDeclaration(node.parent))
          .filter((node) => {
            const text = node.getText();
            return (
              /(?<![[\d.])\d+(?:\.\d+)?px\b|\bsize-\d/.test(text) ||
              numbers.some((number) =>
                new RegExp(
                  `(?<![\\w.-])${number.replace(".", "\\.")} pixels`,
                ).test(text),
              )
            );
          })
          .map(
            (node) =>
              `${file}:${lineOf(node)}: writes a measure of its own. Take it from ${measuresFile}.`,
          ),
      ),
  );
});

// The page shows every size of the package, smallest first, the tight one included, and its
// opening and its rules name all of them.
test("the page shows the four sizes of an icon, smallest first", () => {
  const data = sourceText(measuresFile);
  const keys = [...data.matchAll(/^ {4}key: "(\w+)",$/gm)].map(
    ([, key]) => key,
  );
  assert.deepEqual(keys, Object.keys(iconMeasures.sizes));
  assert.deepEqual(Object.keys(iconMeasures.sizes), [
    "tight",
    "small",
    "medium",
    "large",
  ]);
  assert.match(
    data,
    /detail: `\$\{sizes\.tight\}, \$\{sizes\.small\}, \$\{sizes\.medium\} and \$\{sizes\.large\}`/,
  );
  assert.match(
    sourceText("components/iconography-rules.tsx"),
    /\$\{numbers\.tight\}/,
  );
});

test("the page draws no icon larger than 24 pixels, and never enlarges one", () => {
  assert.ok(Object.values(iconMeasures.sizes).every((size) => size <= 24));
  // A class of Tailwind counts in steps of 4 pixels.
  for (const name of Object.values(iconMeasures.classes)) {
    assert.ok(Number(/^size-(\d+)$/.exec(name)?.[1]) * 4 <= 24, name);
  }
  noBreach(
    pageFiles.flatMap((file) =>
      [
        ...sourceText(file).matchAll(
          /\b(?:scale|zoom)-[\w[\]]+|\bsize-(\d+)\b/g,
        ),
      ]
        .filter(
          ([match, step]) =>
            step === undefined ||
            Number(step) * 4 > 24 ||
            !match.startsWith("size-"),
        )
        .map(
          ([match]) => `${file}: ${match} draws an icon larger than 24 pixels.`,
        ),
    ),
  );
});

test("the rules of the page are words only", () => {
  const rules = "components/iconography-rules.tsx";
  assert.deepEqual(elementsOf(rules), ["Section", "Tag", "RuleList"]);
  assert.deepEqual(importsOf(rules).toSorted(), [
    "./iconography-data",
    "./rule-list",
    "./section",
  ]);
});
