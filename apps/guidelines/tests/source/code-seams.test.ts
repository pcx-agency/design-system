import { strict as assert } from "node:assert";
import { test } from "node:test";

import { seamParts } from "../../components/code-seams.ts";

// A word with no seam stays whole, and a short word has its seams too.
test("a word of a code with no seam stays one piece", () => {
  assert.deepEqual(seamParts("underline-dash"), [["underline-dash"]]);
  assert.deepEqual(seamParts("hover:bg-quiet"), [["hover:"], ["bg-quiet"]]);
});

// A word breaks after a variant's colon, and inside its brackets only after a type hint.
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
    ["source="],
    ['"/'],
    ["motion/"],
    ['success.baked.json"'],
  ]);
  assert.deepEqual(seamParts("<IconSearch/></InputGroupAddon>"), [
    ["<IconSearch/></InputGroupAddon>"],
  ]);
});

// An attribute breaks after its equals sign, never after one inside its quotes or brackets.
test("an attribute breaks after its equals sign only", () => {
  assert.deepEqual(seamParts('orientation="horizontal"'), [
    ["orientation="],
    ['"horizontal"'],
  ]);
  assert.deepEqual(seamParts('defaultValue={["copy"]}'), [
    ["defaultValue="],
    ['{["copy"]}'],
  ]);
  assert.deepEqual(seamParts('data-value="width=full"'), [
    ["data-value="],
    ['"width=full"'],
  ]);
  assert.deepEqual(seamParts("=>"), [["=>"]]);
});
