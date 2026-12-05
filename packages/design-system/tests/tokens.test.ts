import assert from "node:assert/strict";
import { test } from "node:test";

import { resolveColor } from "../source/tokens.ts";
import type { Group } from "../source/tokens.ts";

test("a reference to another reference ends at the real numbers, with its own alpha", () => {
  const document: Group = {
    $type: "color",
    base: { $value: { colorSpace: "srgb", components: [1, 0, 0] } },
    middle: {
      $value: {
        colorSpace: "srgb",
        components: { $ref: "#/base/$value/components" },
        alpha: 0.5,
      },
    },
    outer: {
      $value: {
        colorSpace: "srgb",
        components: { $ref: "#/middle/$value/components" },
        alpha: 0.2,
      },
    },
  };
  const color = resolveColor(document, "outer");
  assert.deepEqual(color.components, [1, 0, 0]);
  assert.equal(color.alpha, 0.2);
  assert.equal(color.hex, "#FF0000");
  assert.equal(color.origin.path, "base");
});

test("a pointer decodes its escapes before the token is looked up", () => {
  const document: Group = {
    "$type": "color",
    "brand/blue": { $value: { colorSpace: "srgb", components: [0, 0, 1] } },
    "faded": {
      $value: {
        colorSpace: "srgb",
        components: { $ref: "#/brand~1blue/$value/components" },
        alpha: 0.4,
      },
    },
  };
  const color = resolveColor(document, "faded");
  assert.equal(color.hex, "#0000FF");
  assert.equal(color.alpha, 0.4);
});

test("a reference that points at itself is refused", () => {
  const document: Group = {
    $type: "color",
    loop: {
      $value: {
        colorSpace: "srgb",
        components: { $ref: "#/loop/$value/components" },
      },
    },
  };
  assert.throws(() => resolveColor(document, "loop"), /Circular reference/);
});
