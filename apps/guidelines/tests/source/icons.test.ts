import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import * as ts from "typescript";

import {
  codeFiles,
  importsOf,
  lineOf,
  noBreach,
  nodesOf,
  sourceText,
  treeOf,
  website,
} from "./website.ts";

// The examples draw their icons one way: a mark the design system has comes from the package,
// and any other icon is borrowed from Lucide through one file, at the line of the set.

const borrowing = "components/example-icons.tsx";
const story = "components/story-marks.tsx";

// The values a file imports from a module, each with its line. A type draws nothing.
const namesFrom = function namesFrom(
  file: string,
  module: string,
): { name: string; line: number }[] {
  return nodesOf(treeOf(file)).flatMap((node) => {
    if (
      !ts.isImportDeclaration(node) ||
      !ts.isStringLiteral(node.moduleSpecifier) ||
      node.moduleSpecifier.text !== module ||
      node.importClause?.isTypeOnly === true
    ) {
      return [];
    }
    const bindings = node.importClause?.namedBindings;
    if (!bindings || !ts.isNamedImports(bindings)) {
      return [];
    }
    return bindings.elements.map((element) => ({
      name: (element.propertyName ?? element.name).text,
      line: lineOf(element),
    }));
  });
};

test("no file of the website but the example icons imports Lucide", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== borrowing)
      .filter((file) => importsOf(file).includes("lucide-react"))
      .map(
        (file) =>
          `${file}: imports lucide-react. Take the mark from the package, or the icon from ${borrowing}.`,
      ),
  );
});

// The twelve marks the design system holds, by the names Lucide gives their drawings: search,
// close, check, the chevron, globe, bag, calendar, share, settings, invite, copy and terminal.
// Two sheets with a plus are another drawing, so a copy with a plus may be borrowed.
const packageMarks =
  /^(?:Lucide)?(?:Search|X|Check|Chevron|Globe|ShoppingBag|Calendar|Share|Settings|Sliders|UserPlus|UserRoundPlus|Copy(?!Plus)|SquareTerminal)/;

test("the example icons borrow none of the marks the package draws", () => {
  const names = namesFrom(borrowing, "lucide-react");
  assert.ok(names.length > 0);
  noBreach(
    names
      .filter(({ name }) => packageMarks.test(name))
      .map(
        ({ name, line }) =>
          `${borrowing}:${line}: borrows ${name}, a mark the package has. Import it from @pcx.agency/design-system/components/icons.`,
      ),
  );
});

// The set draws a line of 1.5 on a grid of 16, and takes its marks from Lucide, on a grid of 24,
// at that line scaled to the grid. A borrowed icon takes the same line, scaled the same way.
test("a borrowed icon takes the line of the set, scaled to the grid of Lucide", () => {
  const set = readFileSync(
    join(website, "../../packages/design-system/source/components/icons.tsx"),
    "utf8",
  );
  assert.match(set, /const strokeInSet = 1\.5;/);
  assert.match(set, /const sizeInSet = 16;/);
  assert.match(set, /const lucideSize = 24;/);
  assert.match(
    set,
    /"strokeWidth": \(strokeInSet \* lucideSize\) \/ sizeInSet,/,
  );
  const code = sourceText(borrowing);
  assert.match(code, /const strokeInSet = 1\.5;/);
  assert.match(code, /const sizeInSet = 16;/);
  assert.match(code, /const lucideSize = 24;/);
  assert.match(
    code,
    /"strokeWidth": \(strokeInSet \* lucideSize\) \/ sizeInSet,/,
  );
  // Every icon the file borrows is drawn with that line, and none takes another after it.
  const borrowed = new Set(
    namesFrom(borrowing, "lucide-react").map(({ name }) => name),
  );
  const drawn = nodesOf(treeOf(borrowing)).filter(
    (node): node is ts.JsxSelfClosingElement =>
      ts.isJsxSelfClosingElement(node) && borrowed.has(node.tagName.getText()),
  );
  assert.equal(drawn.length, borrowed.size);
  noBreach(
    drawn
      .filter(
        (element) =>
          element.attributes.getText() !== "{...propsBorrowed} {...props}",
      )
      .map(
        (element) =>
          `${borrowing}:${lineOf(element)}: ${element.tagName.getText()} must take {...propsBorrowed} {...props} and nothing else.`,
      ),
  );
});

// One meaning, one icon: the kinds of project and the actions of the tool are drawn from the
// marks of the story, so no page picks its own.
const meanings = [
  "IconShare",
  "IconInvite",
  "IconSettings",
  "IconExport",
  "ExampleIconAppWindow",
  "ExampleIconPhone",
  "IconCopy",
  "ExampleIconCopyPlus",
  "ExampleIconPalette",
  "ExampleIconMessage",
  "ExampleIconStore",
  "ExampleIconTag",
  "ExampleIconCart",
  "ExampleIconCreditCard",
];

test("the icons of the story's meanings are drawn only through its marks", () => {
  noBreach(
    codeFiles
      .filter((file) => file !== story && file !== borrowing)
      .flatMap((file) =>
        [
          ...namesFrom(file, "@pcx.agency/design-system/components/icons"),
          ...namesFrom(file, "./example-icons"),
        ]
          .filter(({ name }) => meanings.includes(name))
          .map(
            ({ name, line }) =>
              `${file}:${line}: imports ${name}. Take it from the marks of the story in ${story}.`,
          ),
      ),
  );
});
