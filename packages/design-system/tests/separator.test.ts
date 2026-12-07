import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

// The classes of the separator, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/separator.tsx", import.meta.url),
  "utf8",
);

// Code only: the comments say words such as "dashed border" on purpose.
const code = source
  .split("\n")
  .filter((line) => !line.trim().startsWith("//"))
  .join("\n");

const lineColor = /^bg-(line|strong-line)$/;
const devicePattern = /^dash-(top|left)$/;

const classesOf = function classesOf(key: string): string[] {
  const [, classes = ""] = new RegExp(`${key}:\\s*"([^"]*)"`).exec(code) ?? [];
  return classes.split(" ").filter(Boolean);
};

const utilityFor: Record<string, string> = {
  horizontal: "dash-top",
  vertical: "dash-left",
};

test("each look in each direction names one color or one dash utility", () => {
  for (const orientation of ["horizontal", "vertical"]) {
    for (const look of ["line", "strong", "dash"]) {
      const all = [...classesOf(orientation), ...classesOf(look)];
      const compound = new RegExp(
        `orientation: "${orientation}",\\s*variant: "${look}",\\s*className: "([^"]+)"`,
      ).exec(code)?.[1];
      all.push(...(compound?.split(" ") ?? []));
      const lines = all.filter((name) => lineColor.test(name));
      const dashes = all.filter((name) => devicePattern.test(name));
      assert.equal(
        lines.length + dashes.length,
        1,
        `${orientation} ${look}: ${all}`,
      );
      if (look === "dash") {
        assert.deepEqual(dashes, [utilityFor[orientation]]);
      }
    }
  }
});

test("the component types no gradient and no color value", () => {
  assert.doesNotMatch(
    code,
    /gradient|--dash-color|#[0-9a-f]{3,8}\b|rgb\(|hsl\(|oklch\(/i,
  );
  assert.doesNotMatch(code, /border-(dashed|dotted)/);
});

test("the hairline comes from the token", () => {
  assert.match(code, /h-\(--line-hairline\)/);
  assert.match(code, /w-\(--line-hairline\)/);
  assert.doesNotMatch(code, /\b(h|w)-px\b/);
});
