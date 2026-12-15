import { strict as assert } from "node:assert";
import { test } from "node:test";

import { seamParts } from "../../components/code-seams.ts";

// A short word stays whole, whatever it holds.
test("a word of a code up to the longest whole stays one piece", () => {
  assert.deepEqual(seamParts("hover:bg-quiet"), [["hover:bg-quiet"]]);
  assert.deepEqual(seamParts("underline-dash"), [["underline-dash"]]);
});

// A long word breaks after a variant's colon, and inside its brackets only after a type hint.
test("a long class breaks after its variant and its type hint", () => {
  assert.deepEqual(seamParts("hover:bg-(color:--slider-fill-strong)"), [
    ["hover:"],
    ["bg-(color:", "--slider-fill-strong)"],
  ]);
  assert.deepEqual(seamParts("hover:bg-(color:--toggle-ink)/quiet"), [
    ["hover:"],
    ["bg-(color:", "--toggle-ink)/"],
    ["quiet"],
  ]);
});

// A selector in brackets keeps its colons and slashes, and only the variant after it is a seam.
test("a long class keeps the inside of a selector whole", () => {
  assert.deepEqual(
    seamParts("[&_[data-slot=slider-thumb]]:bg-(color:--slider-fill-strong)"),
    [
      ["[&_[data-slot=slider-thumb]]:"],
      ["bg-(color:", "--slider-fill-strong)"],
    ],
  );
});

// An address breaks after a slash before a word, and a closing tag keeps its slash.
test("a long address breaks after its slashes, never inside a tag", () => {
  assert.deepEqual(seamParts('source="/motion/success.baked.json"'), [
    ['source="/'],
    ["motion/"],
    ['success.baked.json"'],
  ]);
  assert.deepEqual(seamParts("<IconSearch/></InputGroupAddon>"), [
    ["<IconSearch/></InputGroupAddon>"],
  ]);
});
