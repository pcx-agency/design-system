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

// A picture that holds a row in a state draws the look the part gives that state: the solid
// Electric Blue field of a highlighted row, in the Combo box as in the Menu, and the washes of
// the ink by the names of their strengths, so a picture can't keep a look the part has left.
test("a held row draws the highlighted field and the washes the parts give their rows", () => {
  assert.match(
    sourceText("components/combo-box-held.tsx"),
    /const rowHeld = \{ \[hoverValue\]: rowPointed \};/,
  );
  assert.match(
    sourceText("components/menu-shown.tsx"),
    /bg-electric-blue-fill text-electric-blue-fill-ink \[&_svg\]:text-electric-blue-fill-ink/,
  );
  const held = [
    ["components/table-states.tsx", 'const hoverHeld = "bg-ink/quiet";'],
    ["components/side-bar-states.tsx", 'hover: "bg-ink/quiet text-ink",'],
    ["components/side-bar-states.tsx", 'pressed: "bg-ink/strong text-ink",'],
    [
      "components/side-bar-parts.tsx",
      'const personOpen = "bg-ink/quiet text-ink";',
    ],
    [
      "components/side-bar-navigation.tsx",
      '"bg-ink/quiet text-ink [&_[data-slot=side-bar-end]]:opacity-0"',
    ],
  ] as const;
  for (const [file, look] of held) {
    assert.ok(sourceText(file).includes(look), `${file}: ${look}`);
  }
  for (const file of [
    "components/table-states.tsx",
    "components/side-bar-states.tsx",
    "components/side-bar-parts.tsx",
    "components/side-bar-navigation.tsx",
    "components/side-bar-data.ts",
    "components/combo-box-held.tsx",
  ]) {
    assert.doesNotMatch(sourceText(file), /bg-ink\/(?:6|10|16)\b/, file);
  }
  for (const file of [
    "components/toggle-states.tsx",
    "components/hint-beside.tsx",
    "components/hint-states.tsx",
    "components/pop-up-beside.tsx",
    "components/pop-up-states.tsx",
    "components/pagination-states.tsx",
    "components/focus-held.ts",
  ]) {
    assert.doesNotMatch(sourceText(file), /bg-[^ ]*\/(?:6|10|16)\b/, file);
  }
});
