import assert from "node:assert/strict";
import { test } from "node:test";

import { sourceText } from "./website.ts";

// The box of a layer held open for a picture. Base UI puts the focus guards of a layer in its
// container, fixed to the window, and Safari counts a fixed element in the overflow of the box
// it stands in, so the page grew taller than its content under every held menu. The box holds
// the layout of what it holds, so it is the containing block of the guards and they stay in it.
test("the box of a held layer holds the layout of what it holds", () => {
  const box = /className=\{`([^`]*)`\}/.exec(
    sourceText("components/layer-held.tsx"),
  );
  assert.ok(box, "components/layer-held.tsx: the box has no class.");
  assert.ok(
    box[1]?.split(/\s+/).includes("contain-layout"),
    "components/layer-held.tsx: the box lost `contain-layout`, so Safari makes the page taller than its content.",
  );
});
