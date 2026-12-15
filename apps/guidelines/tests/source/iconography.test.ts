import assert from "node:assert/strict";
import { test } from "node:test";

import { buttonMeasures } from "@pcx.agency/design-system/measures/button";
import { iconMeasures } from "@pcx.agency/design-system/measures/icon";
import { inputGroupMeasures } from "@pcx.agency/design-system/measures/input-group";
import { menuMeasures } from "@pcx.agency/design-system/measures/menu";
import { motionIconMeasures } from "@pcx.agency/design-system/measures/motion-icon";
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

// The Iconography page: five blocks, its numbers from the measures of an icon in the package,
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

test("the page has exactly five blocks: the opening, the sizes, the parts in use, motion and the rules", () => {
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
      "IconographyMotion",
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
  assert.deepEqual(links, ["sizes", "in-use", "motion", "rules"]);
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
          `${file}: imports Lucide. Take the icon from @pcx.agency/design-system/components/icons.`,
      ),
  );
});

test("the sizes, lines and gaps of the page come from one measures file, true to the package", () => {
  assert.ok(
    importsOf(measuresFile).includes("@pcx.agency/design-system/measures/icon"),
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
    /detail: `Four, \$\{sizes\.tight\} to \$\{sizes\.large\}`/,
  );
  assert.match(
    sourceText("components/iconography-rules.tsx"),
    /\$\{numbers\.tight\}/,
  );
});

// The one size past 24 is the size the motion icons show at, twice their least size, written once
// in the data of the page. The opening draws one icon large on the grid it is made on, as the
// Logo page draws the mark on its construction: a drawing of the grid, written once.
const motionSize = 'sizeClass: "size-12"';
const openingGrid = 'export const sizeOnGrid = "size-60 max-phone:size-48";';

test("the page draws no still icon larger than 24 pixels, but the one on its grid", () => {
  assert.ok(sourceText(measuresFile).includes(motionSize));
  assert.ok(sourceText(measuresFile).includes(openingGrid));
  assert.equal(12 * 4, motionIconMeasures.size * 2);
  assert.ok(Object.values(iconMeasures.sizes).every((size) => size <= 24));
  // A class of Tailwind counts in steps of 4 pixels.
  for (const name of Object.values(iconMeasures.classes)) {
    assert.ok(Number(/^size-(\d+)$/.exec(name)?.[1]) * 4 <= 24, name);
  }
  noBreach(
    pageFiles.flatMap((file) =>
      [
        ...sourceText(file)
          .replace(motionSize, "")
          .replace(openingGrid, "")
          .matchAll(/\b(?:scale|zoom)-[\w[\]]+|\bsize-(\d+)\b/g),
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
  assert.deepEqual(elementsOf(rules), ["Section", "RuleList"]);
  assert.deepEqual(importsOf(rules).toSorted(), [
    "./iconography-data",
    "./rule-list",
    "./section",
  ]);
});

// The motion icons: their files stay out of git, as the Gilroy files do, so a checkout without
// them builds and shows the rules alone. The page names only the six files, and only one piece
// reads the folder, on the server.
test("the files of the motion icons stay out of git, and the section stands without them", () => {
  const ignored = sourceText("../../.gitignore").split("\n");
  // With no slash at the end, a link to either folder, as a worktree has, is ignored too.
  assert.ok(ignored.includes("apps/guidelines/public/fonts"));
  assert.ok(ignored.includes("apps/guidelines/public/motion"));
  const section = "components/iconography-motion.tsx";
  const code = sourceText(section);
  // The case of the six is drawn only when every file is there; the rules always are.
  assert.match(code, /const isShown = hasEveryFile\(\);/);
  assert.match(code, /\{isShown \? \(/);
  assert.match(code, /\) : null\}\s*<RuleList rules=\{motionRules\} \/>/);
  assert.match(code, /motionIcons\.every\(/);
  // No other piece of the page reads files, and no piece names a file of the folder itself.
  for (const file of pageFiles.filter((one) => one !== section)) {
    assert.ok(
      !importsOf(file).some((name) => name.startsWith("node:")),
      `${file} reads files`,
    );
  }
  assert.ok(
    pageFiles
      .filter((file) => file !== measuresFile)
      .every((file) => !/\.json["`]/.test(sourceText(file))),
  );
  // The case is a client piece that the server piece draws, and the only one with a motion icon.
  const users = pageFiles.filter((file) =>
    importsOf(file).includes(
      "@pcx.agency/design-system/components/motion-icon",
    ),
  );
  assert.deepEqual(users, ["components/iconography-motion-case.tsx"]);
});

// The decision of 2026-12-10: Lucide draws the icons inside the parts, and Iconly Pro the large
// icons of a page and the few that move. The opening, the description of the page, the rules
// and the Files page say so, and the four sizes bind the icons inside a part.
test("the opening, the rules and the Files page give Lucide the icons inside the parts", () => {
  const lead =
    "the icons inside its parts from Lucide, and the large icons of a page and the few that move from Iconly Pro.";
  // The words of the opening, as a reader reads them across the lines of the file.
  const opening = sourceText("components/iconography-opening.tsx")
    .replaceAll(/\{" "\}\s*<Highlight>(\w+)<\/Highlight>/g, " $1")
    .replaceAll(/\s+/g, " ");
  assert.ok(opening.includes(lead), opening);
  assert.ok(sourceText("components/page-metadata.ts").includes(lead));
  assert.match(
    sourceText("components/iconography-rules.tsx"),
    /"Every icon inside a part is a Lucide icon\. The large icons of a page and every motion icon come from Iconly Pro/,
  );
  assert.match(
    sourceText("components/iconography-rules.tsx"),
    /`An icon inside a part is \$\{numbers\.sizes\}, set by/,
  );
  noBreach(
    [
      "components/iconography-opening.tsx",
      "components/iconography-rules.tsx",
      "components/page-metadata.ts",
      "components/files-sources.tsx",
    ].flatMap((file) =>
      /still icons from|every still icon|a still icon is/i.test(
        sourceText(file),
      )
        ? [
            `${file}: it gives Lucide every still icon. Lucide draws the icons inside the parts.`,
          ]
        : [],
    ),
  );
});

test("the rules of motion are words only, and true to the package", () => {
  const data = sourceText(measuresFile);
  assert.match(data, /export const motionRules = \[/);
  assert.match(data, /never a control/);
  assert.match(data, /Nothing loops\./);
  assert.match(
    data,
    /With reduced motion it shows its last frame and never plays\./,
  );
  assert.match(
    data,
    /\$\{pixelsInWords\(motionIconMeasures\.size\)\} or larger/,
  );
  assert.equal(motionIconMeasures.size, iconMeasures.sizes.large);
  assert.equal(motionIconMeasures.line, iconMeasures.lines.large);
  // The line is one weight at every size: the page names it, and never a multiple of it.
  assert.match(
    data,
    /its line is \$\{pixelsInWords\(motionIconMeasures\.line\)\} at every size\./,
  );
  assert.match(
    data,
    /detail: `Line \$\{inPixels\(motionIconMeasures\.line\)\}`,/,
  );
  assert.doesNotMatch(data, /motionIconMeasures\.line \*/);
  assert.deepEqual(
    [...data.matchAll(/^ {2}\{ key: "(\w+)", name: "\w+" \},$/gm)].map(
      ([, key]) => key,
    ),
    ["success", "error", "warning", "upload", "download", "search"],
  );
});
