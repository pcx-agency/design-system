import { strict as assert } from "node:assert";
import { test } from "node:test";

import { sectionInView } from "../../components/section-in-view.ts";

// The observer tells of the sections whose place changed, never of one that stays in the band.
// So the links keep the sections in the band from one change to the next.
test("a section that leaves the band gives the place back to the one still in it", () => {
  const order = ["usage", "sizes", "rules"];
  const inBand = new Set<string>();
  let current = sectionInView(
    order,
    inBand,
    [{ id: "usage", isInBand: true }],
    undefined,
  );
  assert.equal(current, "usage");
  current = sectionInView(
    order,
    inBand,
    [{ id: "sizes", isInBand: true }],
    current,
  );
  assert.equal(current, "sizes");
  current = sectionInView(
    order,
    inBand,
    [{ id: "sizes", isInBand: false }],
    current,
  );
  assert.equal(current, "usage");
  current = sectionInView(
    order,
    inBand,
    [{ id: "usage", isInBand: false }],
    current,
  );
  assert.equal(
    current,
    "usage",
    "with no section in the band, the place stays",
  );
});
