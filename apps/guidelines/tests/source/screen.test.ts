import { strict as assert } from "node:assert";
import { test } from "node:test";

import { compile } from "tailwindcss";

import { sourceText } from "./website.ts";

// A list of a screen with no line above it takes away the room above its first row, and only
// there: each later row keeps its room under the dashed line between the rows. Tailwind reads
// stacked variants from left to right, so the child comes before the first child.
test("a list of a screen with no line above it takes away the room above its first row only", async () => {
  const list =
    /export const ScreenList[\s\S]*?hasLineAbove \? "dash-top" : "([^"]+)"/.exec(
      sourceText("components/screen.tsx"),
    )?.[1];
  assert.ok(list !== undefined, "ScreenList names its classes without a line");
  const compiler = await compile(
    "@theme { --spacing: 4px; }\n@tailwind utilities;",
  );
  const css = compiler.build(list.split(" "));
  const selectors = [...css.matchAll(/^([^{\n]+)\{\s*padding-top: 0px;/gm)].map(
    ([, selector]) => selector?.trim() ?? "",
  );
  assert.equal(selectors.length, 1, css);
  assert.match(selectors[0] ?? "", /> \*\):first-child$/, css);
});
