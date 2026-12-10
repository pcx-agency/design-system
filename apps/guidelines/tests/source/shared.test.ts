import assert from "node:assert/strict";
import { test } from "node:test";

import { codeFiles, noBreach, piecesOf, sourceText } from "./website.ts";

// What several pages show in the same way is written once and shared, so a change to one page
// reaches the others, and no page drifts from the rest with a copy of its own.

// Each word, or the start of each sentence, stands only in the file named beside it.
const piecesElsewhere = function piecesElsewhere(
  owner: string,
  pieces: readonly string[],
  what: string,
): string[] {
  return codeFiles
    .filter((file) => file !== owner)
    .flatMap(piecesOf)
    .filter(({ text }) => pieces.some((piece) => text.startsWith(piece)))
    .map(
      ({ file, line, text }) =>
        `${file}:${line}: "${text.slice(0, 40)}" is ${what}, typed again here. Import it from ${owner}.`,
    );
};

// A piece of code stands only in the file named beside it.
const writtenOnce = function writtenOnce(
  owner: string,
  code: RegExp,
  what: string,
): string[] {
  return codeFiles
    .filter((file) => file !== owner && code.test(sourceText(file)))
    .map(
      (file) =>
        `${file}: ${what} is written again here. Use the one of ${owner}.`,
    );
};

test("the choices of the menu of a board are typed in one file and drawn by one piece", () => {
  noBreach([
    ...piecesElsewhere(
      "components/board-choices-data.ts",
      ["Rulers", "Compact", "Comfortable", "Spacious", "Rows with a dot"],
      "a choice of the menu of a board",
    ),
    ...writtenOnce(
      "components/board-choices.tsx",
      /<MenuLabel>Density<\/MenuLabel>|\bviewChecks\.map\(|\bdensities\.map\(/,
      "a group of the choices of a board",
    ),
  ]);
});

test("the ink on the field of a color is typed in one file", () => {
  noBreach(
    writtenOnce(
      "components/part-colors.ts",
      /--role-ink:var\(--role-(?:dark|light)-ink\)/,
      "the ink on the field of a color",
    ),
  );
});

test("the Toggle draws its colors with the grid of the button, in the same tight size", () => {
  const toggle = "components/toggle-colors.tsx";
  assert.ok(
    /<ColorRowsForLooks\b/.test(sourceText(toggle)) &&
      !/<ColorRows\b/.test(sourceText(toggle)),
    `${toggle}: the colors of the toggle are drawn by hand. Draw them with ColorRowsForLooks.`,
  );
  noBreach(
    writtenOnce(
      "components/color-rows-for-looks.tsx",
      /max-wide:h-8 max-wide:gap-1\.5 max-wide:px-3 max-wide:text-small/,
      "the tight size of a row of colors",
    ),
  );
});

// The website keeps one hook on the width of the window. The Date picker and the Side bar keep
// their own copies in the package, which the website does not hold.
test("one hook on the website reads the width of the window, from the layout tokens", () => {
  const hook = "components/resizable-stack.tsx";
  noBreach(
    writtenOnce(hook, /\bmatchMedia\(/, "a hook on the width of the window"),
  );
  assert.ok(
    /layout\.breakpoints\.find\(/.test(sourceText(hook)) &&
      !/width: \d/.test(sourceText(hook)),
    `${hook}: the width of the window is typed by hand. Read it from the layout tokens.`,
  );
});

// The Side bar copies the link of a project from a menu of its own, so its row is not held here.
test("the inner menu of the ways to share is typed in one file and drawn by one piece", () => {
  noBreach([
    ...piecesElsewhere(
      "components/share-inner-menu-data.ts",
      ["Send by email"],
      "a row of the inner menu of the ways to share",
    ),
    ...writtenOnce(
      "components/share-inner-menu.tsx",
      /w-48 max-phone:w-36 max-phone:min-w-0|<MenuInnerTrigger>Share</,
      "the inner menu of the ways to share",
    ),
  ]);
});

test("the cells of a page of the Studio website in a table are drawn by one piece", () => {
  noBreach(
    writtenOnce(
      "components/table-cells.tsx",
      /<PersonInCell person=\{page\.editor\}/,
      "the cells of a page in a table",
    ),
  );
});

test("the dialog that invites a person holds what one piece draws", () => {
  noBreach(
    writtenOnce(
      "components/dialog-invite.tsx",
      /inviteWords\.(?:placeholder|role)\b/,
      "the form of the dialog that invites a person",
    ),
  );
});

test("the underline of emphasis is drawn by the package, and no file types its dashes again", () => {
  noBreach([
    ...writtenOnce(
      "components/opening.tsx",
      /\bunderline-dash\b/,
      "the underline of emphasis",
    ),
    ...codeFiles
      .filter((file) => /\bdecoration-dashed\b/.test(sourceText(file)))
      .map(
        (file) =>
          `${file}: a dashed underline is typed here. Emphasis takes the Highlight of components/opening.tsx.`,
      ),
  ]);
});
