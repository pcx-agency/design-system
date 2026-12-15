import { mkdirSync, writeFileSync } from "node:fs";
import path from "node:path";

import { PDFDocument } from "pdf-lib";

import { halves } from "../components/pages.ts";
import {
  isHydrated,
  openBrowser,
  waitForFonts,
} from "../tests/rendered/chrome.ts";

import { runOnWebsite, say, website } from "./serve.ts";

// The PDF edition of the brand guidelines. Chrome prints each page of the brand half from the
// same website, at the width of a large screen, each as one page of the PDF as tall as the page
// on the screen, so the website and the PDF can't differ. The pages are joined in the order of
// the bar. With PAGES_URL set it prints that website; without it, the built website.

// The width the pages are printed at, and the theme. Dark is the theme a reader meets first.
const width = 1440;
const theme = process.env.PDF_THEME === "light" ? "light" : "dark";

// Chrome prints a page of at most 200 inches, which is 19,200 pixels.
const tallest = 19_200;

const output = path.join(website, "dist", `pcx-brand-guidelines-${theme}.pdf`);

const pagesToPrint = halves.find((half) => half.key === "brand")?.pages ?? [];

const print = async function print(address: string) {
  const browser = await openBrowser();
  const book = await PDFDocument.create();
  book.setTitle("PCX brand guidelines");
  book.setAuthor("PCX");
  try {
    const context = await browser.newContext({
      viewport: { width, height: 900 },
      reducedMotion: "reduce",
    });
    await context.addInitScript((chosen) => {
      window.localStorage.setItem("pcx-guidelines-theme", chosen);
    }, theme);
    const page = await context.newPage();
    for (const { path: pagePath, name } of pagesToPrint) {
      const response = await page.goto(address + pagePath, {
        waitUntil: "load",
      });
      if (response?.status() !== 200) {
        say(`${pagePath} answers with ${String(response?.status())}.`);
        return 1;
      }
      await page.waitForFunction(isHydrated, undefined, { timeout: 30_000 });
      await page.evaluate(waitForFonts);
      await page.emulateMedia({ media: "print" });
      await page.waitForTimeout(400);
      const height = await page.evaluate(
        () => document.documentElement.scrollHeight,
      );
      if (height > tallest) {
        say(`${pagePath} is ${height} pixels tall, more than Chrome prints.`);
        return 1;
      }
      const printed = await page.pdf({
        width: `${width}px`,
        height: `${height}px`,
        printBackground: true,
      });
      const part = await PDFDocument.load(printed);
      const [sheet] = await book.copyPages(part, [0]);
      if (sheet !== undefined) book.addPage(sheet);
      await page.emulateMedia({ media: "screen" });
      say(`${name}: printed.`);
    }
    mkdirSync(path.dirname(output), { recursive: true });
    writeFileSync(output, await book.save());
    say(`The PDF edition is at ${path.relative(website, output)}.`);
    return 0;
  } finally {
    await browser.close();
  }
};

process.exitCode = await runOnWebsite(print);
