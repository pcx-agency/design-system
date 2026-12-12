import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import {
  backgroundsFor,
  chooseFamily,
  chooseTemplate,
  namesForBackgrounds,
  namesForFamilies,
  namesForFields,
  namesForLooks,
  pagesFor,
  portrait,
  templateNames,
} from "@pcx-agency/design-system/cinematic";
import * as ts from "typescript";

import {
  fileOf,
  picturesForBackgrounds,
  remakeCommand,
  picturesForFamilies,
  picturesForFields,
  picturesForLooks,
  openingShot,
  sceneShot,
  shotHost,
  shotSize,
  shotSource,
  templateGroups,
  templateShots,
  templateUses,
} from "../../components/cinematic-data.ts";
import type { Shot } from "../../components/cinematic-data.ts";

import {
  codeFiles,
  filesIn,
  noBreach,
  nodesOf,
  sourceText,
  treeOf,
  website,
} from "./website.ts";

// The Cinematic page: its blocks in order, and pictures only, each one an image the shots tool of
// the studio made from real pages of this website. A picture exists for every template, family,
// field, background and look of the package, with its words for a screen reader, its size, and
// the command that makes it again. Nothing on the page draws a scene of its own or holds a frame.

const page = "app/cinematic/page.tsx";
const pieces = codeFiles.filter((file) =>
  /^components\/cinematic-[a-z-]+\.tsx?$/.test(file),
);

const shots: readonly Shot[] = [
  openingShot,
  sceneShot,
  ...Object.values(templateShots),
  ...Object.values(picturesForFamilies),
  ...Object.values(picturesForFields),
  ...Object.values(picturesForBackgrounds),
  ...Object.values(picturesForLooks),
];

test("the page has its blocks in order, from the opening to the rules", () => {
  const frame = nodesOf(treeOf(page)).find(
    (node): node is ts.JsxElement =>
      ts.isJsxElement(node) &&
      node.openingElement.tagName.getText() === "PageFrame",
  );
  assert.ok(frame);
  assert.deepEqual(
    frame.children
      .filter((child) => ts.isJsxSelfClosingElement(child))
      .map((child) => child.tagName.getText()),
    [
      "CinematicOpening",
      "Band",
      "CinematicParts",
      "CinematicTemplates",
      "CinematicColor",
      "CinematicBackgrounds",
      "CinematicLooks",
      "CinematicRules",
    ],
  );
  const links = [...sourceText(page).matchAll(/\{ id: "([a-z-]+)"/g)].map(
    ([, id]) => id,
  );
  assert.deepEqual(links, [
    "the-scene",
    "templates",
    "color",
    "backgrounds",
    "looks",
    "rules",
  ]);
  // Each block after the opening stands under the ID of its link.
  const ids = pieces.flatMap((file) =>
    [
      ...sourceText(file).matchAll(
        /<(?:Section|section|CinematicStrip)\s+id="([a-z-]+)"/g,
      ),
    ].map(([, id]) => id),
  );
  assert.deepEqual(ids.toSorted(), links.toSorted());
});

test("the page shows pictures only: no frame, no scene drawn in the page, no blur", () => {
  noBreach(
    pieces.flatMap((file) =>
      /<iframe|perspective|preserve-3d|transform-3d|rotateX|translateZ|blur\(/.test(
        sourceText(file),
      )
        ? [
            `${file}: draws a scene or holds a frame. Show a picture of the tool.`,
          ]
        : [],
    ),
  );
});

test("a picture exists for every template, family, field, background and look", () => {
  assert.deepEqual(Object.keys(templateShots), [...templateNames]);
  assert.deepEqual(Object.keys(picturesForFamilies), [...namesForFamilies]);
  assert.deepEqual(Object.keys(picturesForFields), [...namesForFields]);
  assert.deepEqual(Object.keys(picturesForBackgrounds), [
    ...namesForBackgrounds,
  ]);
  assert.deepEqual(Object.keys(picturesForLooks), [...namesForLooks]);
  assert.deepEqual(Object.keys(templateUses), [...templateNames]);
  assert.deepEqual(
    templateGroups.flatMap((group) => group.templates).toSorted(),
    [...templateNames].toSorted(),
  );
});

// The width and the height of a lossless WebP file, from its header.
const sizeOf = function sizeOf(file: string) {
  const bytes = readFileSync(file);
  assert.equal(bytes.toString("latin1", 12, 16), "VP8L", `${file} is lossless`);
  const [first = 0, second = 0, third = 0, fourth = 0] = bytes.subarray(21, 25);
  return {
    width: first + (second % 64) * 256,
    height: Math.floor(second / 64) + third * 4 + (fourth % 16) * 1024,
  };
};

test("every picture is a lossless WebP file of the format of a post, and every file is shown", () => {
  assert.deepEqual(shotSize, portrait);
  const files = filesIn("public/cinematic");
  assert.deepEqual(
    files.toSorted(),
    [...new Set(shots.map((shot) => `public${shotSource(shot)}`))].toSorted(),
  );
  for (const shot of shots) {
    const file = join(website, `public${shotSource(shot)}`);
    assert.ok(existsSync(file), file);
    // The header keeps each length less one.
    const size = sizeOf(file);
    assert.ok(Math.abs(size.width - shotSize.width) < 2, fileOf(shot));
    assert.ok(Math.abs(size.height - shotSize.height) < 2, fileOf(shot));
  }
});

test("every picture has words for a screen reader, and the image takes its size", () => {
  for (const shot of shots) {
    assert.ok(
      shot.alt.split(" ").length >= 6 && shot.alt.endsWith("."),
      `${fileOf(shot)}: its alt text says what it shows, in a sentence`,
    );
  }
  // A picture shown twice is one shot, so one file has one alt text.
  const fileAlts = new Map(shots.map((shot) => [fileOf(shot), shot.alt]));
  assert.equal(new Set(fileAlts.values()).size, fileAlts.size);
  for (const shot of shots) {
    assert.equal(fileAlts.get(fileOf(shot)), shot.alt, fileOf(shot));
  }
  const image = sourceText("components/cinematic-image.tsx");
  for (const words of [
    "alt={shot.alt}",
    "width={shotSize.width}",
    "height={shotSize.height}",
    "sizes={sizes}",
  ]) {
    assert.ok(image.includes(words), words);
  }
});

test("every picture names the command that makes it from real pages of this website", () => {
  for (const shot of shots) {
    const template = chooseTemplate(shot.template);
    assert.ok(
      shot.pages.includes("/color"),
      `${fileOf(shot)} shows the Color page`,
    );
    const count = pagesFor(template);
    if (count !== undefined) {
      assert.equal(shot.pages.length, count, fileOf(shot));
    }
    for (const path of shot.pages) {
      assert.notEqual(path, "/cinematic", fileOf(shot));
      assert.ok(
        existsSync(join(website, `app${path}/page.tsx`)),
        `${fileOf(shot)}: ${path} is no page of this website`,
      );
    }
    const command = remakeCommand(shot);
    assert.ok(
      command.startsWith(
        `node packages/shots/source/command-line.ts --template ${shot.template} `,
      ),
    );
    assert.ok(command.includes(`--address ${shotHost}/color`));
    assert.ok(
      chooseFamily(shot.family).steps[shot.field] !== undefined,
      `${fileOf(shot)}: ${shot.family} has no ${shot.field} field`,
    );
    assert.ok(command.endsWith(`--output ${fileOf(shot)}.png`));
    const background = /--background ([a-z]+)/.exec(command)?.[1] ?? "field";
    assert.ok(
      backgroundsFor(template).some((name) => name === background),
      `${fileOf(shot)}: the ${shot.template} template takes no ${background}`,
    );
  }
});

// A class that keeps room around an element: a padding or a margin, at any width of the window.
const roomAround = /(?:^|\s)(?:[a-z-]+:)*-?[pm][xytrbl]?-/;

const classesOf = function classesOf(
  element: ts.JsxOpeningLikeElement,
): string {
  const attribute = element.attributes.properties.find(
    (property): property is ts.JsxAttribute =>
      ts.isJsxAttribute(property) && property.name.getText() === "className",
  );
  return attribute?.initializer?.getText() ?? "";
};

test("every picture touches the lines of its cell: nothing keeps room around it", () => {
  const breaches: string[] = [];
  for (const file of pieces) {
    for (const node of nodesOf(treeOf(file))) {
      if (
        !ts.isJsxSelfClosingElement(node) ||
        node.tagName.getText() !== "CinematicImage"
      ) {
        continue;
      }
      const cell = node.parent;
      const where = `${file}: a picture`;
      if (roomAround.test(classesOf(node))) {
        breaches.push(`${where} keeps room around it. Let it fill its cell.`);
      }
      if (
        ts.isJsxElement(cell) &&
        roomAround.test(classesOf(cell.openingElement))
      ) {
        breaches.push(
          `${where} stands in a cell with room inside. Let it fill its cell.`,
        );
      }
    }
  }
  noBreach(breaches);
  const image = sourceText("components/cinematic-image.tsx");
  assert.ok(
    image.includes("block h-auto w-full"),
    "the image takes the full width of its cell",
  );
});

test("a picture with a caption shares a subgrid with its row, so the row ends on one line", () => {
  const breaches: string[] = [];
  for (const file of pieces) {
    for (const node of nodesOf(treeOf(file))) {
      if (
        !ts.isJsxElement(node) ||
        node.openingElement.tagName.getText() !== "figure"
      ) {
        continue;
      }
      const tags = node.children.flatMap((child) =>
        ts.isJsxSelfClosingElement(child)
          ? [child.tagName.getText()]
          : ts.isJsxElement(child)
            ? [child.openingElement.tagName.getText()]
            : [],
      );
      if (
        tags.includes("CinematicImage") &&
        tags.includes("figcaption") &&
        !classesOf(node.openingElement).includes("grid-rows-subgrid")
      ) {
        breaches.push(
          `${file}: a picture and its caption stand in a figure of their own height. Give the figure a subgrid of its row.`,
        );
      }
    }
  }
  noBreach(breaches);
});

test("the rules are words only, and say the studio tool keeps its own copy", () => {
  const rules = sourceText("components/cinematic-rules.tsx");
  assert.doesNotMatch(rules, /CinematicImage|<svg|<img/);
  for (const words of [
    "gradient",
    "glow",
    "shadow",
    "focus look blurs",
    "one family",
    "mark is never a background",
    "between two words",
    "shots tool of the studio",
    "keeps its own copy of this data until the package is published",
  ]) {
    assert.ok(rules.includes(words), words);
  }
});
