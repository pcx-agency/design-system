import assert from "node:assert/strict";
import { test } from "node:test";

import { halves } from "../../components/pages.ts";

import { sourceFiles } from "./website.ts";

// The menus of the bar are held to the pages that exist.

test("every page of the guidelines is in one half of the bar, and only once", () => {
  // A page of the guidelines is a folder of `app` with a page of its own, one level deep.
  const onDisk = sourceFiles
    .map((file) => /^app\/([a-z-]+)\/page\.tsx$/.exec(file)?.[1])
    .filter((name) => name !== undefined)
    .map((name) => `/${name}`)
    .toSorted();
  const linked = halves
    .flatMap((half) => half.pages.map((page) => page.path as string))
    .toSorted();
  assert.deepEqual(linked, onDisk);
});
