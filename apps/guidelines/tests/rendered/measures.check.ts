import { after, before, describe, test } from "node:test";

import type { Browser } from "playwright-core";

import { unrecorded } from "./exceptions.ts";
import { bar } from "./measures/bar.ts";
import { heads } from "./measures/heads.ts";
import { lines } from "./measures/lines.ts";
import { load } from "./measures/load.ts";
import { pictures } from "./measures/pictures.ts";
import { room } from "./measures/room.ts";
import { sideways } from "./measures/sideways.ts";
import { structure } from "./measures/structure.ts";
import { textSizes } from "./measures/text-sizes.ts";
import { touch } from "./measures/touch.ts";
import { wording } from "./measures/wording.ts";
import { words } from "./measures/words.ts";
import {
  assertNoBreaches,
  openBrowser,
  pagePaths,
  servesGilroy,
  skipsWithoutGilroy,
} from "./pages.ts";
import { startVisits } from "./visits.ts";
import type { Measure } from "./visits.ts";

// Every measure of the pages, in the order the output names them. Each is a group of tests of
// its own, with one test for each page, and none opens a page of its own: a page is opened
// once for each window, and the measures of that window share the load. One file holds them
// all, because Node runs each file of checks in a process of its own, which shares nothing.
const measures: readonly Measure[] = [
  bar,
  ...heads,
  lines,
  ...load,
  pictures,
  room,
  ...sideways,
  structure,
  ...textSizes,
  touch,
  wording,
  words,
];

let browser: Browser;
let isGilroyServed = false;
let breachesOf: ReturnType<typeof startVisits>;
before(async () => {
  browser = await openBrowser();
  isGilroyServed = await servesGilroy(browser);
  // A measure that is skipped without Gilroy takes no step on a page either.
  breachesOf = startVisits(
    browser,
    measures.filter(
      (measure) => measure.withoutGilroy === undefined || isGilroyServed,
    ),
  );
});
after(async () => {
  await browser.close();
});

for (const measure of measures) {
  describe(measure.name, { concurrency: 4 }, () => {
    for (const pagePath of pagePaths) {
      test(pagePath, async (testContext) => {
        if (
          measure.withoutGilroy !== undefined &&
          skipsWithoutGilroy(isGilroyServed, testContext, measure.withoutGilroy)
        ) {
          return;
        }
        const breaches = await breachesOf(measure, pagePath);
        assertNoBreaches(
          measure.exceptions === undefined
            ? breaches
            : unrecorded(measure.exceptions, pagePath, breaches),
          measure.label(pagePath),
        );
      });
    }
  });
}
