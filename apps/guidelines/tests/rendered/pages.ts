import { existsSync, readdirSync } from "node:fs";
import path from "node:path";
import type { TestContext } from "node:test";
import { fileURLToPath } from "node:url";

import type { Browser, BrowserContext, Page } from "playwright-core";

export { openBrowser } from "./chrome.ts";

// The folder of the website, two levels above this file.
const website = fileURLToPath(new URL("../../", import.meta.url));

// A folder whose name starts with one of these makes no page of its own address: a private
// folder, a parameter or a slot of Next.
const foldersWithoutAddress = ["_", "[", "@"];

const addressesUnder = function addressesUnder(
  folder: string,
  address: string,
): string[] {
  const found = existsSync(path.join(folder, "page.tsx"))
    ? [address === "" ? "/" : address]
    : [];
  const folders = readdirSync(folder, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .filter(
      (entry) =>
        !foldersWithoutAddress.some((start) => entry.name.startsWith(start)),
    )
    .map((entry) => entry.name)
    .sort();
  for (const name of folders) {
    // A group in round brackets orders the folders and adds nothing to the address.
    const step = name.startsWith("(") ? "" : `/${name}`;
    found.push(...addressesUnder(path.join(folder, name), address + step));
  }
  return found;
};

// Every page of the website, read from the folders of `app`, so a new page is checked with no
// new code. The address `/` only sends a person on to the first page, so it has no folder.
export const pagePaths = addressesUnder(path.join(website, "app"), "");

// Gilroy is a commercial typeface, kept out of git, so a machine of the checks may not have it.
export const hasGilroyFiles = existsSync(
  path.join(website, "public", "fonts", "gilroy"),
);

const address = process.env.PAGES_URL;
if (address === undefined || address === "") {
  throw new Error(
    "The checks of the pages need the address of the website in PAGES_URL. Run them with pnpm run check:pages.",
  );
}

// The address of the website, without a slash at its end.
export const pagesAddress = address.replace(/\/$/, "");

// The time a page takes to settle once React holds it: the parts that measure themselves, such
// as a trail, place what they hold.
export const settleTime = 400;

// React has taken over every control of the page: each holds the props React gives it. Until
// then a press opens nothing and a label may not name its control yet. A development server
// takes longer to get there than a built website.
export const isHydrated = function isHydrated() {
  return [
    ...document.querySelectorAll(
      "button, [role=checkbox], [role=radio], [role=switch], [role=combobox]",
    ),
  ].every((control) =>
    Object.keys(control).some((key) => key.startsWith("__reactProps")),
  );
};

const isGilroyLoaded = function isGilroyLoaded() {
  return [...document.fonts].some(
    (font) =>
      font.family.replace(/["']/g, "") === "Gilroy" && font.status === "loaded",
  );
};

// A measure of width is true only in Gilroy. In the typeface that stands in for it the words
// are wider or narrower, so a line breaks elsewhere and a page that holds may fail, or one that
// fails may hold. On a machine without the files of Gilroy such a check says so and is skipped,
// and it runs on a machine of the team, which has them. Returns true when the check is skipped.
// `isServed` is what `servesGilroy` said for the run, so a skipped check opens no page.
export const skipsWithoutGilroy = function skipsWithoutGilroy(
  isServed: boolean,
  testContext: TestContext,
  measure: string,
) {
  if (isServed) return false;
  testContext.skip(`Gilroy is not loaded, so ${measure} is not measured`);
  return true;
};

// Waits for the fonts of a page, so no line is measured in a fallback font, and says whether
// the page is taken with a finger.
export const waitForFonts = async function waitForFonts() {
  await document.fonts.ready;
  return matchMedia("(pointer: coarse)").matches;
};

type PageOptions = {
  // True to take the page with a finger: the page then matches `(pointer: coarse)`, which a
  // phone context of Playwright alone does not make Chrome do.
  isCoarse?: boolean;
};

// Makes a page of a context, before it asks for an address.
export const makePage = async function makePage(
  context: BrowserContext,
  { isCoarse = false }: PageOptions = {},
): Promise<Page> {
  const page = await context.newPage();
  if (isCoarse) {
    const session = await context.newCDPSession(page);
    await session.send("Emulation.setEmitTouchEventsForMouse", {
      enabled: true,
      configuration: "mobile",
    });
  }
  return page;
};

// Asks the website for a page and returns the status of its answer.
export const requestPage = async function requestPage(
  page: Page,
  pagePath: string,
) {
  const response = await page.goto(pagesAddress + pagePath, {
    waitUntil: "load",
  });
  return response?.status();
};

// What a check fails with on a page that does not answer with 200, so none measures an error
// page.
export const statusError = function statusError(
  pagePath: string,
  status: number | undefined,
) {
  return new Error(`${pagePath} answers with ${String(status)}, not 200.`);
};

type SettleOptions = PageOptions & {
  // The time the page is left to stand still, in milliseconds.
  time?: number;
};

// Waits until React holds the controls of a page, its fonts are in and it stands still.
export const settlePage = async function settlePage(
  page: Page,
  pagePath: string,
  { isCoarse = false, time = settleTime }: SettleOptions = {},
) {
  await page.waitForFunction(isHydrated, undefined, { timeout: 30_000 });
  const isPointerCoarse = await page.evaluate(waitForFonts);
  if (isCoarse && !isPointerCoarse) {
    throw new Error(
      `${pagePath} is not taken with a finger: (pointer: coarse) does not match.`,
    );
  }
  await page.waitForTimeout(time);
};

// Opens a page and waits until React holds its controls, its fonts are in and it stands still.
// A page that does not answer with 200 fails here, so no check measures an error page.
export const openPage = async function openPage(
  context: BrowserContext,
  pagePath: string,
  options: PageOptions = {},
): Promise<Page> {
  const page = await makePage(context, options);
  const status = await requestPage(page, pagePath);
  if (status !== 200) {
    await page.close();
    throw statusError(pagePath, status);
  }
  await settlePage(page, pagePath, options);
  return page;
};

// Says whether the website serves Gilroy, read from its first page. Every page takes its fonts
// from the same layout, so a check that is only true in Gilroy asks once, before its pages, and
// a machine without the files opens no page it would not measure.
export const servesGilroy = async function servesGilroy(browser: Browser) {
  const [firstPath] = pagePaths;
  if (firstPath === undefined) return false;
  const context = await browser.newContext();
  const page = await openPage(context, firstPath);
  const isServed = await page.evaluate(isGilroyLoaded);
  await context.close();
  return isServed;
};

// Fails a test with every breach on a line of its own, so one run names them all.
export const assertNoBreaches = function assertNoBreaches(
  breaches: readonly string[],
  what: string,
) {
  const unique = [...new Set(breaches)];
  if (unique.length > 0) {
    throw new Error(
      `${what}:\n${unique.map((breach) => `  - ${breach}`).join("\n")}`,
    );
  }
};
