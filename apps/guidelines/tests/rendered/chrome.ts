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
