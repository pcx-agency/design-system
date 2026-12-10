import type { Browser, Page } from "playwright-core";

import type { ExceptionOnRecord } from "./exceptions.ts";
import {
  makePage,
  openPage,
  requestPage,
  settlePage,
  settleTime,
  statusError,
} from "./pages.ts";

// The windows the pages are measured in: a broad screen, three phones down to the narrowest
// still in use, and the phone taken with a finger, where the controls grow. A page is opened
// once in each window, and every measure that needs the window runs on that one load.
export const viewports = {
  broad: { width: 1440, height: 900, isPhone: false, isCoarse: false },
  phone390: { width: 390, height: 800, isPhone: true, isCoarse: false },
  phone360: { width: 360, height: 800, isPhone: true, isCoarse: false },
  phone320: { width: 320, height: 800, isPhone: true, isCoarse: false },
  finger: { width: 360, height: 800, isPhone: true, isCoarse: true },
} as const;

export type ViewportName = keyof typeof viewports;

// What a measure that listens to the load of a page gives back when it starts.
type Listener = {
  // Told the status of the answer, as soon as the page has answered.
  answered: (status: number | undefined) => void;
  // The breaches it heard until now.
  heard: () => string[];
};

// One group of tests: what is measured on every page in one window. A measure opens no page of
// its own. It names the steps it takes on the page the window is opened with, and the steps of
// all the measures of a window run in this order: every one that listens, then every one that
// reads, then the ones that act, by their turn.
export type Measure = {
  // The name of its group of tests, as the output shows it.
  name: string;
  viewport: ViewportName;
  // What stands over the breaches of a page in a failure.
  label: (pagePath: string) => string;
  // What is not measured without Gilroy. Only a measure that is true in Gilroy alone names it,
  // and a machine without the files of Gilroy skips it.
  withoutGilroy?: string;
  // The check whose exceptions on record its breaches pass through.
  exceptions?: ExceptionOnRecord["check"];
  // Starts before the page is asked for, so it hears the whole load. The page is then left alone
  // for `time` milliseconds after its load, before the measure is asked what it heard.
  listen?: { time: number; start: (page: Page) => Listener };
  // Reads the page as it loaded and changes nothing on it.
  read?: (page: Page) => Promise<string[]>;
  // Presses, points, scrolls or moves the focus, after every measure has read the page. The
  // lowest turn goes first.
  act?: { turn: number; run: (page: Page) => Promise<string[]> };
};

// What a measure found on one page: its breaches, or the error that stopped it.
type Outcome = { breaches: string[] } | { error: unknown };

// Opens one page in one window and runs the steps of every measure of that window on it.
const visitPage = async function visitPage(
  browser: Browser,
  viewportName: ViewportName,
  pagePath: string,
  measures: readonly Measure[],
) {
  const viewport = viewports[viewportName];
  const outcomes = new Map<Measure, Outcome>();
  const hasFailed = (measure: Measure) => {
    const outcome = outcomes.get(measure);
    return outcome !== undefined && "error" in outcome;
  };
  // The first error of a measure stands, as the first one ends a test.
  const fail = (measure: Measure, error: unknown) => {
    if (!hasFailed(measure)) outcomes.set(measure, { error });
  };
  const add = (measure: Measure, breaches: readonly string[]) => {
    const outcome = outcomes.get(measure);
    if (outcome === undefined) {
      outcomes.set(measure, { breaches: [...breaches] });
    } else if ("breaches" in outcome) {
      outcome.breaches.push(...breaches);
    }
  };
  const context = await browser.newContext({
    viewport: { width: viewport.width, height: viewport.height },
    isMobile: viewport.isPhone,
    hasTouch: viewport.isPhone,
  });
  try {
    let page = await makePage(context, viewport);
    const listeners = new Map<Measure, Listener>();
    for (const measure of measures) {
      if (measure.listen !== undefined) {
        listeners.set(measure, measure.listen.start(page));
      }
    }
    const status = await requestPage(page, pagePath);
    for (const listener of listeners.values()) listener.answered(status);
    // A page that does not answer with 200 is an error page. Only a measure that listens to
    // the load says what it heard of it, and every other measure fails with the status.
    const isAnswered = status === 200;
    if (!isAnswered) {
      for (const measure of measures) {
        if (!listeners.has(measure)) {
          fail(measure, statusError(pagePath, status));
        }
      }
    }
    if (isAnswered || listeners.size > 0) {
      const times = [...listeners.keys()].map(
        (measure) => measure.listen?.time ?? 0,
      );
      await settlePage(page, pagePath, {
        isCoarse: viewport.isCoarse,
        time: Math.max(settleTime, ...times),
      });
      for (const [measure, listener] of listeners) {
        add(measure, listener.heard());
      }
    }
    if (!isAnswered) return outcomes;
    for (const measure of measures) {
      if (measure.read === undefined) continue;
      try {
        add(measure, await measure.read(page));
      } catch (error) {
        fail(measure, error);
      }
    }
    const acting = measures
      .filter((measure) => measure.act !== undefined)
      .sort((one, two) => (one.act?.turn ?? 0) - (two.act?.turn ?? 0));
    // A measure that fails while it acts may leave the page in the middle of a press. The page
    // is then opened again for the measures after it, so one failure never hides or causes
    // another. This is the only second load of a page, and it takes a failure to cause it.
    let isSpoiled = false;
    for (const measure of acting) {
      if (measure.act === undefined || hasFailed(measure)) continue;
      try {
        if (isSpoiled) {
          await page.close();
          page = await openPage(context, pagePath, viewport);
          isSpoiled = false;
        }
        add(measure, await measure.act.run(page));
      } catch (error) {
        fail(measure, error);
        isSpoiled = true;
      }
    }
  } catch (error) {
    // The page did not open or did not settle, so no measure that is still waiting ran.
    for (const measure of measures) {
      if (!outcomes.has(measure)) fail(measure, error);
    }
  } finally {
    await context.close();
  }
  return outcomes;
};

// Shares the loads between the measures of a run. Returns what gives the breaches a measure
// found on a page. The first measure of a window that asks for a page opens it, and the steps
// of every measure of that window run on that load, so the measures that ask later wait for
// the same visit and open nothing.
export const startVisits = function startVisits(
  browser: Browser,
  measures: readonly Measure[],
) {
  const visits = new Map<string, ReturnType<typeof visitPage>>();
  return async function breachesOf(measure: Measure, pagePath: string) {
    const key = `${measure.viewport} ${pagePath}`;
    let visit = visits.get(key);
    if (visit === undefined) {
      visit = visitPage(
        browser,
        measure.viewport,
        pagePath,
        measures.filter((other) => other.viewport === measure.viewport),
      );
      visits.set(key, visit);
    }
    const outcome = (await visit).get(measure);
    if (outcome === undefined) {
      throw new Error(`${measure.name}: ${pagePath} was not measured.`);
    }
    if ("error" in outcome) throw outcome.error;
    return outcome.breaches;
  };
};
