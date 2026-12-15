import assert from "node:assert/strict";
import { test } from "node:test";

import { colorFamilies } from "@pcx.agency/design-system/illustration";
import * as ts from "typescript";

import { accents, cupCode } from "../../components/illustration-data.ts";

import {
  codeFiles,
  importsOf,
  noBreach,
  nodesOf,
  sourceText,
  treeOf,
} from "./website.ts";

// The Illustration page: its blocks in order, its drawings from the package alone, the code it
// shows true to the drawing beside it, and rules in words only.

const page = "app/illustration/page.tsx";
const pieces = codeFiles.filter((file) =>
  /^components\/illustration-[a-z-]+\.tsx?$/.test(file),
);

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
      "IllustrationOpening",
      "Band",
      "IllustrationSystem",
      "IllustrationPlatform",
      "IllustrationColor",
      "IllustrationLibrary",
      "IllustrationInUse",
      "IllustrationRecipe",
      "IllustrationRules",
    ],
  );
  const links = [...sourceText(page).matchAll(/\{ id: "([a-z-]+)"/g)].map(
    ([, id]) => id,
  );
  assert.deepEqual(links, [
    "the-system",
    "platform",
    "color",
    "library",
    "in-use",
    "draw-a-new-subject",
    "rules",
  ]);
  // Each block after the opening stands under the ID of its link.
  const ids = pieces.flatMap((file) =>
    [
      ...sourceText(file).matchAll(
        /<(?:Section|section|StripSection)\s+id="([a-z-]+)"/g,
      ),
    ].map(([, id]) => id),
  );
  assert.deepEqual(ids.toSorted(), links.toSorted());
});

test("every drawing of the page comes from the package, and the page draws none by hand", () => {
  noBreach(
    pieces.flatMap((file) => {
      const text = sourceText(file);
      return [
        ...(/<polygon|<polyline|<ellipse/.test(text)
          ? [`${file}: draws a shape of its own. Draw it with the package.`]
          : []),
        ...importsOf(file)
          .filter(
            (name) =>
              name.includes("illustration") &&
              !name.startsWith("@pcx.agency/design-system/illustration") &&
              !name.startsWith("./illustration-"),
          )
          .map((name) => `${file}: imports ${name}.`),
      ];
    }),
  );
});

test("the Color section shows the four brand colors, each once", () => {
  assert.deepEqual(
    accents.map((accent) => accent.family),
    [...colorFamilies],
  );
});

test("the code the page shows is the code of the cup it draws", () => {
  assert.equal(sourceText("components/illustration-cup.ts"), cupCode);
});

test("the rules of the page are words only, and name what a drawing never has", () => {
  const rules = sourceText("components/illustration-rules.tsx");
  assert.doesNotMatch(rules, /<svg|design-system\/illustration\//);
  for (const word of [
    "second one",
    "gradient",
    "glow",
    "shadow",
    "transparency",
    "no words",
    "no background",
  ]) {
    assert.ok(rules.includes(word), word);
  }
});
