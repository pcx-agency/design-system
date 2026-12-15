import type { Page } from "playwright-core";

import { hasGilroyFiles } from "../pages.ts";
import { viewports } from "../visits.ts";
import type { Measure, ViewportName } from "../visits.ts";

// The files of Gilroy are not in git. Where they are missing, the requests for them fail by
// design, and only those requests are let through.
const isExempt = function isExempt(url: string) {
  return !hasGilroyFiles && url.includes("/fonts/gilroy/");
};

// What only a development server asks for: its socket that reloads the page, and the reports
// of the source of an error.
const developmentRequests = ["/_next/webpack-hmr", "/__nextjs"];

// Listens to a page from before it is asked for, so nothing of its load is missed.
const hearLoad = function hearLoad(page: Page) {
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
  return {
    answered: (status: number | undefined) => {
      if (status !== 200) {
        breaches.push(`the page answers ${String(status)}`);
      }
    },
    // A copy, so what a later measure stirs up on the page does not count as its load.
    heard: () => [...breaches],
  };
};

const loadsAt = function loadsAt(viewport: ViewportName): Measure {
  const { width } = viewports[viewport];
  return {
    name: `a page loads clean at ${width} pixels`,
    viewport,
    label: (pagePath) => `${pagePath} at ${width} pixels`,
    // Errors of React come after the load, when it takes over the page.
    listen: { time: 800, start: hearLoad },
  };
};

export const load = [loadsAt("broad"), loadsAt("phone320")];
