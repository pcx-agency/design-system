import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// The classes of the button, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/button.tsx", import.meta.url),
  "utf8",
);

const looks = ["default", "secondary", "outline", "ghost", "link"];

// A class that sets the color of the line around the button.
const lineColor = /^border-(transparent|ring|\(color:)/;

// A link takes the classes of the button without a merge. Two colors for one line would then
// stand on one element, and the stylesheet would pick one by its own order.
test("every look of the button names the color of its own line, and the base names none", () => {
  const [, base = ""] = /cva\(\s*"([^"]+)"/.exec(source) ?? [];
  const baseNames = base.split(" ");
  assert.ok(
    baseNames.includes("border"),
    "the base sets the width of the line",
  );
  assert.deepEqual(
    baseNames.filter((name) => lineColor.test(name)),
    [],
  );
  for (const look of looks) {
    const [, classes = ""] =
      new RegExp(`\\b${look}:\\s*"([^"]+)"`).exec(source) ?? [];
    const colors = classes.split(" ").filter((name) => lineColor.test(name));
    assert.equal(colors.length, 1, `${look}: ${classes}`);
  }
});
