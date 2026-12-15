import type { Page } from "playwright-core";

import type { Measure } from "../visits.ts";

// A picture of toasts: a second toaster held still, which shows only the toasts sent to its ID.
const pictureSelector = 'section[aria-label="Picture of toasts"]';

// The pictures of toasts that hold no toast. A picture is sent its toasts once React holds the
// page, so one that stands empty was sent none, or sent them to another toaster.
const emptyPictures = function emptyPictures(selector: string) {
  return [...document.querySelectorAll(selector)].flatMap((picture, index) => {
    if (picture.querySelector("[data-sonner-toast]") !== null) return [];
    const section = picture.parentElement?.closest("section[id]")?.id;
    return [
      `the picture of toasts number ${String(index + 1)}, in #${section ?? "no section"}, holds no toast`,
    ];
  });
};

const measurePictures = async function measurePictures(page: Page) {
  // The toasts come in a moment after the page settles, so the measure waits for them a while.
  await page
    .waitForFunction(
      (selector) =>
        [...document.querySelectorAll(selector)].every(
          (picture) => picture.querySelector("[data-sonner-toast]") !== null,
        ),
      pictureSelector,
      { timeout: 2000 },
    )
    .catch(() => undefined);
  return page.evaluate(emptyPictures, pictureSelector);
};

// Every picture of toasts holds the toasts it was given, whatever their status, the one that
// waits too.
export const pictures: Measure = {
  name: "every picture of toasts holds its toasts",
  viewport: "broad",
  label: (pagePath) => pagePath,
  read: measurePictures,
};
