import { strict as assert } from "node:assert";
import { test } from "node:test";

import { sourceText } from "./website.ts";

// What the letters of a toggle that is off are, by its look, as the package sets them: a quiet
// look, the ghost toggle or the pill group, sets them in the quiet ink, and the outline look in
// the ink of its color.
const wordsForLook: Readonly<Record<string, string>> = {
  ghost: "stand quiet",
  pill: "stand quiet",
  outline: "the ink of the color",
};

// The section of states of each part, and where it names the look its Rest example shows.
const parts = [
  {
    file: "components/toggle-states.tsx",
    look: /variant=\{state\.key === "rest" \? "(\w+)"/,
  },
  { file: "components/toggle-group-states.tsx", look: /variant="(\w+)"/ },
];

test("the Rest state of the Toggle and the Toggle group names the ink of the look it shows", () => {
  for (const { file, look } of parts) {
    const text = sourceText(file);
    const shown = look.exec(text)?.[1] ?? "";
    const words = wordsForLook[shown];
    assert.ok(words, `${file}: the look of the Rest example is "${shown}".`);
    const description =
      /key: "rest",[\s\S]*?description:\s*"([^"]+)"/.exec(text)?.[1] ?? "";
    assert.ok(
      description.includes(words),
      `${file}: at rest the ${shown} look's letters ${words}, but the Rest text says "${description}".`,
    );
  }
});
