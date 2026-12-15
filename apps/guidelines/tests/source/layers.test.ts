import assert from "node:assert/strict";
import { test } from "node:test";

import * as ts from "typescript";

import { nodesOf, sourceText, treeOf } from "./website.ts";

// The values of one attribute, written as a string, on every element of one name in a tree,
// such as the align of each PopUpBeside. The same words elsewhere in the file, such as in the
// code of a row, never count.
const valuesOn = function valuesOn(
  tree: ts.SourceFile,
  element: string,
  attribute: string,
): string[] {
  return nodesOf(tree).flatMap((node) => {
    if (!ts.isJsxOpeningElement(node) && !ts.isJsxSelfClosingElement(node)) {
      return [];
    }
    if (node.tagName.getText(tree) !== element) return [];
    return node.attributes.properties.flatMap((property) =>
      ts.isJsxAttribute(property) &&
      property.name.getText(tree) === attribute &&
      property.initializer !== undefined &&
      ts.isStringLiteral(property.initializer)
        ? [property.initializer.text]
        : [],
    );
  });
};

// A small panel is shown held open beside its words, never as a closed trigger a visitor must
// press to see the point. Each row of these sections holds its panel open through one piece,
// and its trigger stays live.
test("the sides and alignments of a small panel hold the panel open beside its words", () => {
  const rows = [
    ["components/pop-up-sides.tsx", "<PopUpBeside"],
    ["components/hover-card-sides.tsx", "<BesideForHoverCard"],
    ["components/hint-sides.tsx", "<HintBeside"],
  ] as const;
  for (const [file, piece] of rows) {
    const text = sourceText(file);
    assert.ok(
      text.includes("<PlacementSection"),
      `${file}: the rows are not drawn by PlacementSection.`,
    );
    assert.ok(
      text.includes(piece),
      `${file}: the panel of a row is not held open by ${piece}.`,
    );
  }
  // The alignments of the Pop-up are one row, with its panel held open at the end.
  assert.deepEqual(
    valuesOn(treeOf("components/pop-up-aligns.tsx"), "PopUpBeside", "align"),
    ["end"],
    "components/pop-up-aligns.tsx: the panel of the row is not held open at the end.",
  );
  for (const file of [
    "components/pop-up-beside.tsx",
    "components/hover-card-beside.tsx",
    "components/hint-beside.tsx",
  ]) {
    assert.ok(
      sourceText(file).includes("<LayerBeside"),
      `${file}: the panel is not held open in LayerBeside.`,
    );
  }
  assert.match(
    sourceText("components/placement-section.tsx"),
    /width="panel"/,
    "components/placement-section.tsx: a row is too narrow for a panel held open.",
  );
});

test("the check of the alignment reads the prop of the panel, never the code of its row", () => {
  const sample = (code: string) =>
    ts.createSourceFile(
      "sample.tsx",
      code,
      ts.ScriptTarget.Latest,
      true,
      ts.ScriptKind.TSX,
    );
  assert.deepEqual(
    valuesOn(
      sample('<Row code=\'align="end"\'><PopUpBeside align="start" /></Row>'),
      "PopUpBeside",
      "align",
    ),
    ["start"],
  );
  assert.deepEqual(
    valuesOn(sample("<Row><PopUpBeside /></Row>"), "PopUpBeside", "align"),
    [],
  );
});

// The States of the Pop-up and the Hint are the shared section, as the Hover card's are.
test("the States of the Pop-up and the Hint are the shared section", () => {
  for (const file of [
    "components/pop-up-states.tsx",
    "components/hint-states.tsx",
    "components/hover-card-states.tsx",
  ]) {
    const text = sourceText(file);
    assert.ok(
      text.includes("<StatesSection"),
      `${file}: the states are not drawn by StatesSection.`,
    );
    assert.ok(
      !text.includes("<Section"),
      `${file}: the states repeat the section by hand.`,
    );
  }
});

// The Looks of the Menu hold each menu open under its trigger, and the code of a look is the
// code that sets it: the trigger takes no variant, the Button it renders does.
test("the Looks of the Menu hold each menu open and copy the code that sets the look", () => {
  assert.ok(
    sourceText("components/menu-looks.tsx").includes("<MenuShown"),
    "components/menu-looks.tsx: the menu of a look is not held open.",
  );
  assert.match(
    sourceText("components/menu-data.ts"),
    /code: `render=\{<Button variant="\$\{look\.key\}" \/>\}`/,
    "components/menu-data.ts: the code of a look is not the render of the Button.",
  );
});

// The Menu shows its disabled row and trigger in its States, as the Context menu shows its
// states, and has no section of its own for them.
test("the Menu shows the disabled row and trigger in its States", () => {
  const page = sourceText("app/components/menu/page.tsx");
  assert.ok(
    page.includes("<MenuStates />"),
    "app/components/menu/page.tsx: no States.",
  );
  assert.ok(
    !/id: "disabled"/.test(page),
    "app/components/menu/page.tsx: Disabled stands apart.",
  );
  const data = sourceText("components/menu-data.ts");
  for (const code of [
    "<MenuItem disabled>",
    "<MenuTrigger disabled>",
    "data-highlighted",
  ]) {
    assert.ok(
      data.includes(`code: "${code}"`),
      `components/menu-data.ts: no state with ${code}.`,
    );
  }
});

// The four edges are the sides of a layer on every page: the Drawer names them as the Sheet does.
test("the Drawer names its four edges Sides, as the Sheet does", () => {
  const page = sourceText("app/components/drawer/page.tsx");
  assert.ok(
    page.includes('{ id: "sides", name: "Sides" }'),
    "app/components/drawer/page.tsx: no Sides.",
  );
  assert.ok(
    !/Directions/.test(page),
    "app/components/drawer/page.tsx: Directions still stands.",
  );
  assert.ok(
    sourceText("components/drawer-sides.tsx").includes("readoutWords.side"),
    "components/drawer-sides.tsx: the read-out does not name the side.",
  );
});

// Every In use of the family reads out what a person did last, under the lead.
test("the In use of the Menu, the Pop-up and the Navigation menu has a live read-out", () => {
  for (const file of [
    "components/menu-in-use.tsx",
    "components/pop-up-in-use.tsx",
    "components/navigation-menu-in-use.tsx",
  ]) {
    assert.match(
      sourceText(file),
      /head=\{\s*<Readout/,
      `${file}: no read-out under the lead.`,
    );
  }
});
