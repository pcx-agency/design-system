import { strict as assert } from "node:assert";
import { test } from "node:test";

import { sizesFor } from "../../components/cinematic-sizes.ts";

import { sourceText } from "./website.ts";

const figures = sourceText("components/cinematic-figures.tsx");

// The column classes of each row of pictures, as the figures of the page write them.
const columns = Object.fromEntries(
  [
    ...(/const columnsFor = \{([^}]+)\}/.exec(figures)?.[1] ?? "").matchAll(
      /(\w+): "([^"]+)"/g,
    ),
  ].map(([, name, classes]) => [name, classes ?? ""]),
);

// A picture asks the browser for an image as wide as it stands. A row that is one column on a
// phone asks for the whole window there, so a phone never gets a picture half as wide as it.
test("a picture of a row asks for the width it takes at each window", () => {
  assert.deepEqual(Object.keys(columns), ["two", "three", "four"]);
  assert.equal(
    sizesFor(columns.two ?? ""),
    "(max-width: 640px) 100vw, (max-width: 960px) 50vw, 50vw",
  );
  assert.equal(
    sizesFor(columns.three ?? ""),
    "(max-width: 640px) 100vw, (max-width: 960px) 34vw, 34vw",
  );
  assert.equal(
    sizesFor(columns.four ?? ""),
    "(max-width: 640px) 50vw, (max-width: 960px) 50vw, 25vw",
  );
  assert.match(
    figures,
    /sizes=\{sizesFor\(columnsFor\[columns\]\)\}/,
    "components/cinematic-figures.tsx: the sizes of a picture are not read from its columns.",
  );
});
