import { after, before, describe, test } from "node:test";

import type { Browser } from "playwright-core";

import {
  assertNoBreaches,
  hasGilroyFiles,
  isHydrated,
  openBrowser,
  pagePaths,
  pagesAddress,
  waitForFonts,
} from "./pages.ts";

// The files of Gilroy are not in git. Where they are missing, the requests for them fail by
// design, and only those requests are let through.
const isExempt = function isExempt(url: string) {
  return !hasGilroyFiles && url.includes("/fonts/gilroy/");
};

// What only a development server asks for: its socket that reloads the page, and the reports
// of the source of an error.
const developmentRequests = ["/_next/webpack-hmr", "/__nextjs"];

let browser: Browser;
before(async () => {
  browser = await openBrowser();
});
after(async () => {
  await browser.close();
});

for (const width of [1440, 360]) {
  describe(`a page loads clean at ${width} pixels`, { concurrency: 4 }, () => {
    for (const pagePath of pagePaths) {
      test(pagePath, async () => {
        const context = await browser.newContext({
          viewport: { width, height: 900 },
        });
        const page = await context.newPage();
        const breaches: string[] = [];
        page.on("console", (message) => {
          if (message.type() !== "error") return;
          // A request that fails writes a line of its own to the console, under its address,
          // so the files that are let through are let through here too.
          if (isExempt(message.location().url)) return;
          breaches.push(`console error: ${message.text().slice(0, 200)}`);
        });
        page.on("pageerror", (error) => {
          breaches.push(`page error: ${String(error).slice(0, 200)}`);
        });
        page.on("requestfailed", (request) => {
          const url = request.url();
          if (isExempt(url)) return;
          if (developmentRequests.some((part) => url.includes(part))) return;
          const reason = request.failure()?.errorText ?? "no reason";
          breaches.push(`failed request: ${url} (${reason})`);
        });
        page.on("response", (response) => {
          const url = response.url();
          if (response.status() < 400 || isExempt(url)) return;
          breaches.push(`request answered ${response.status()}: ${url}`);
        });
        const response = await page.goto(pagesAddress + pagePath, {
          waitUntil: "load",
        });
        if (response?.status() !== 200) {
          breaches.push(`the page answers ${String(response?.status())}`);
        }
        await page.waitForFunction(isHydrated, undefined, { timeout: 30_000 });
        await page.evaluate(waitForFonts);
        // Errors of React come after the load, when it takes over the page.
        await page.waitForTimeout(800);
        await context.close();
        assertNoBreaches(breaches, `${pagePath} at ${width} pixels`);
      });
    }
  });
}
