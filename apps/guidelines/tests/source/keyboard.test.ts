import assert from "node:assert/strict";
import { test } from "node:test";

import { sourceText } from "./website.ts";

// A live example is used with the keyboard as with the pointer. The Press list of the Context
// menu had rows a keyboard could never reach, so their actions stood nowhere else.
test("each row of the Press list takes the focus and opens its menu from the keyboard", () => {
  const area = sourceText("components/context-menu-area.tsx");
  assert.match(
    area,
    /<PageRow\s+page=\{page\}\s+tabIndex=\{0\}\s+onKeyDown=\{openFromKeyboard\}\s*\/>/,
    "components/context-menu-area.tsx: a row of the list takes no focus or no keys.",
  );
  assert.match(
    area,
    /event\.key === "ContextMenu" \|\| \(event\.shiftKey && event\.key === "F10"\)/,
    "components/context-menu-area.tsx: Shift+F10 or the Menu key no longer opens the menu.",
  );
  assert.match(area, /event\.preventDefault\(\);/);
  assert.match(area, /new MouseEvent\("contextmenu", \{/);
  const row = sourceText("components/context-menu-page-row.tsx");
  assert.match(row, /tabIndex=\{tabIndex\}\s+onKeyDown=\{onKeyDown\}/);
});
