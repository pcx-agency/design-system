import assert from "node:assert/strict";
import { test } from "node:test";

import { sourceText } from "./website.ts";

// A live example is used with the keyboard as with the pointer. The rows of the Context menu page
// take the focus, the part opens their menu from the keyboard, and the lead of the list says how.
test("each row of the Context menu page takes the focus, and the page names the keys", () => {
  assert.match(
    sourceText("components/context-menu-page-row.tsx"),
    /<ContextMenuTrigger\s+tabIndex=\{0\}/,
    "components/context-menu-page-row.tsx: a row of the list takes no focus.",
  );
  assert.match(
    sourceText("components/context-menu-area.tsx"),
    /Shift with F10 or the Menu key/,
    "components/context-menu-area.tsx: the lead of the Press list no longer names the keyboard.",
  );
});

// The rules of the page ask that every action of a context menu also stands elsewhere.
test("the actions of a row of the Press list also stand in a button at its end", () => {
  const area = sourceText("components/context-menu-area.tsx");
  assert.match(
    area,
    /<RowMenu\b[^]*<PageActions\b[^]*<ContextMenuContent>\s*<PageActions\b/,
    "components/context-menu-area.tsx: an action of the menu stands nowhere else.",
  );
});
