import { chromium } from "playwright-core";
import type { Browser } from "playwright-core";

// The checks use the Chrome that is installed, on a Mac of the team and on the machines of
// GitHub Actions alike, so no browser is downloaded for them.
export const openBrowser = async function openBrowser(): Promise<Browser> {
  try {
    return await chromium.launch({ channel: "chrome" });
  } catch (error) {
    if (String(error).includes("distribution 'chrome' is not")) {
      throw new Error(
        "Chrome is not installed on this machine, and the checks of the pages run in it.",
        { cause: error },
      );
    }
    throw error;
  }
};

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

// Waits for the fonts of a page, so no line is measured in a fallback font, and says whether
// the page is taken with a finger.
export const waitForFonts = async function waitForFonts() {
  await document.fonts.ready;
  return matchMedia("(pointer: coarse)").matches;
};
