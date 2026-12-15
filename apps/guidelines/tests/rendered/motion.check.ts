import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";
import { after, before, test } from "node:test";

import type { Browser, Page } from "playwright-core";

import { bakingNameOf } from "../../scripts/motion-baking.ts";
import { website } from "../../scripts/serve.ts";

import { openBrowser, pagesAddress } from "./pages.ts";

// The motion icons. Each baked file moves as its original, frame by frame, and every icon on the
// Iconography page draws under the script policy of the website, with nothing blocked. Their
// files come from Iconly and stay out of git, so a machine without them, such as the checks of
// GitHub, skips both and says why. The comparison itself is tested on a drawing of its own, on
// any machine.

const motionFolder = path.join(website, "public", "motion");

const withoutFiles =
  "The motion icons come from Iconly and stay out of git, and this machine has none of their files.";

// The original files of the folder, each with the name of its baked file.
const originals = (existsSync(motionFolder) ? readdirSync(motionFolder) : [])
  .map((name) => ({ name, bakingName: bakingNameOf(name) }))
  .filter(
    (file): file is { name: string; bakingName: string } =>
      file.bakingName !== undefined,
  )
  .toSorted((first, second) => first.name.localeCompare(second.name));

// The icons the Iconography page shows, read from its data as text, since the check can't import
// a file of the website. A list it can't find fails the check rather than leaving it nothing to
// test.
const listOnPage = /export const motionIcons = \[([\s\S]*?)\] as const;/.exec(
  readFileSync(path.join(website, "components", "iconography-data.ts"), "utf8"),
)?.[1];
if (listOnPage === undefined) {
  throw new Error(
    "The list motionIcons in components/iconography-data.ts has changed its shape. Read it again here.",
  );
}
const keysOnPage = [...listOnPage.matchAll(/key: "([\da-z-]+)"/g)].map(
  (match) => match[1] ?? "",
);

// The full player runs expressions and plays an original. The light player runs none and plays
// a baked file, as the Motion icon does. Both come from the package that plays the icons.
const playerFile = function playerFile(build: "lottie_svg" | "lottie_light") {
  return createRequire(
    path.join(website, "..", "..", "packages", "design-system", "package.json"),
  ).resolve(`lottie-web/build/player/${build}.min.js`);
};

// How far apart a baked frame may stand from its original: the share of the drawn pixels that
// differ. A baked file moves within a few hundredths, the edges of a line shifting by less than a
// pixel; a file that lost its spring stands apart by far more.
const shareApartAtMost = 0.05;

// The size the frames are drawn at, in pixels.
const sizeDrawn = 256;

let browser: Browser;
let page: Page;

before(async () => {
  browser = await openBrowser();
  page = await browser.newPage();
  await page.setContent("<!doctype html><body></body>");
  // Each build sets the same global, so each is kept under a name of its own as it loads.
  await page.addScriptTag({ path: playerFile("lottie_svg") });
  await page.evaluate(() => {
    const scope = window as unknown as Record<string, unknown>;
    scope["fullPlayer"] = scope["lottie"];
  });
  await page.addScriptTag({ path: playerFile("lottie_light") });
  await page.evaluate(() => {
    const scope = window as unknown as Record<string, unknown>;
    scope["lightPlayer"] = scope["lottie"];
  });
});

after(async () => {
  await browser.close();
});

// Plays two files side by side, the first on the full player and the second on either, and
// answers with the frame where they stand most apart, at every frame and every half frame. Each
// frame is drawn from its SVG alone, so the two players never share an element.
const mostApart = async function mostApart(
  original: unknown,
  other: unknown,
  playerForOther: "fullPlayer" | "lightPlayer",
) {
  return page.evaluate(
    async ({ first, second, otherPlayer, size }) => {
      // A player is read by the names of its methods, which are the names of Lottie.
      type Methods = Record<string, (...values: unknown[]) => unknown>;
      const call = (target: unknown, method: string, ...values: unknown[]) =>
        (target as Methods)[method]?.(...values);
      const scope = window as unknown as Record<string, unknown>;
      const draw = async (player: unknown, data: unknown) => {
        if (player === undefined)
          throw new Error("A player of Lottie did not load.");
        const box = document.createElement("div");
        box.style.width = `${size}px`;
        box.style.height = `${size}px`;
        document.body.append(box);
        const animation = call(player, "loadAnimation", {
          container: box,
          renderer: "svg",
          loop: false,
          autoplay: false,
          animationData: structuredClone(data),
        });
        // The player either draws the file or says it can't, and a file it never draws fails.
        await new Promise<void>((resolve, reject) => {
          const timer = setTimeout(() => {
            reject(
              new Error("The player didn't draw a file within 15 seconds."),
            );
          }, 15_000);
          call(animation, "addEventListener", "DOMLoaded", () => {
            clearTimeout(timer);
            resolve();
          });
          for (const failure of ["error", "data_failed"]) {
            call(animation, "addEventListener", failure, () => {
              clearTimeout(timer);
              reject(new Error("The player can't draw a file."));
            });
          }
        });
        return { animation, box };
      };
      const canvas = new OffscreenCanvas(size, size);
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (context === null) throw new Error("No canvas to draw on.");
      // The pixels of a frame, drawn from the SVG of its player.
      const pixelsOf = async (box: HTMLElement) => {
        const svg = box.querySelector("svg");
        if (svg === null) throw new Error("A player drew no SVG.");
        const text = new XMLSerializer().serializeToString(svg);
        const address = URL.createObjectURL(
          new Blob([text], { type: "image/svg+xml" }),
        );
        const image = new Image();
        image.src = address;
        await image.decode();
        context.clearRect(0, 0, size, size);
        context.drawImage(image, 0, 0, size, size);
        URL.revokeObjectURL(address);
        return context.getImageData(0, 0, size, size).data;
      };
      // A pixel as it shows: its color weighed by its cover, so a faint edge counts for little,
      // then its cover.
      const shownAt = (pixels: Uint8ClampedArray, place: number) => {
        const [red = 0, green = 0, blue = 0, cover = 0] = pixels.subarray(
          place,
          place + 4,
        );
        return [
          ...[red, green, blue].map((value) => (value * cover) / 255),
          cover,
        ];
      };
      const [a, b] = [
        await draw(scope["fullPlayer"], first),
        await draw(scope[otherPlayer], second),
      ];
      const { ip, op } = first as { ip: number; op: number };
      let worst = { share: 0, frame: 0 };
      for (let frame = 0; frame <= op - ip - 1; frame += 0.5) {
        call(a.animation, "goToAndStop", frame, true);
        call(b.animation, "goToAndStop", frame, true);
        const [x, y] = [await pixelsOf(a.box), await pixelsOf(b.box)];
        // A pixel stands apart when its color or its cover differs, and counts as drawn when
        // either frame covers it or it stands apart, so a faint difference is never lost.
        let drawn = 0;
        let apart = 0;
        for (let place = 0; place < x.length; place += 4) {
          const [shown, shownBeside] = [shownAt(x, place), shownAt(y, place)];
          const isApart = shown.some(
            (value, channel) =>
              Math.abs(value - (shownBeside[channel] ?? 0)) > 48,
          );
          const cover = Math.max(shown.at(-1) ?? 0, shownBeside.at(-1) ?? 0);
          if (isApart) apart += 1;
          if (isApart || cover > 120) drawn += 1;
        }
        const share = drawn === 0 ? 0 : apart / drawn;
        if (share > worst.share) worst = { share, frame };
      }
      call(a.animation, "destroy");
      call(b.animation, "destroy");
      document.body.replaceChildren();
      return worst;
    },
    {
      first: original,
      second: other,
      otherPlayer: playerForOther,
      size: sizeDrawn,
    },
  );
};

const fileIn = function fileIn(name: string): unknown {
  return JSON.parse(readFileSync(path.join(motionFolder, name), "utf8"));
};

const inPercent = function inPercent(share: number) {
  return `${(share * 100).toFixed(2)} percent`;
};

// The tick of the tests of the package. The comparison is tested on it, so it is tested on any
// machine, with or without the files from Iconly.
const sampleTick = function sampleTick() {
  return JSON.parse(
    readFileSync(
      path.join(
        website,
        "..",
        "..",
        "packages",
        "design-system",
        "tests",
        "fixtures",
        "motion-icon-tick.json",
      ),
      "utf8",
    ),
  ) as {
    layers: {
      ks: Record<string, Record<string, unknown>>;
      shapes: { it: Record<string, unknown>[] }[];
    }[];
  };
};

// The tick turned by an expression: half a turn over its half second.
const turningTick = function turningTick(): unknown {
  const tick = sampleTick();
  const [layer] = tick.layers;
  if (layer === undefined)
    throw new Error("The tick of the tests has no layer.");
  layer.ks["r"] = { ...layer.ks["r"], x: "var $bm_rt;\n$bm_rt = time * 360;" };
  return tick;
};

// The tick in another color, red where it is black, with the same lines.
const otherColorTick = function otherColorTick(): unknown {
  const tick = sampleTick();
  const line = tick.layers[0]?.shapes[0]?.it.find(
    (item) => item["ty"] === "st",
  );
  if (line === undefined) throw new Error("The tick of the tests has no line.");
  line["c"] = { a: 0, k: [1, 0, 0, 1] };
  return tick;
};

// The tick at a cover of its own, faint at 40 and gone at 0.
const sampleCovered = function sampleCovered(cover: number): unknown {
  const tick = sampleTick();
  const [layer] = tick.layers;
  if (layer === undefined)
    throw new Error("The tick of the tests has no layer.");
  layer.ks["o"] = { a: 0, k: cover };
  return tick;
};

test("the comparison finds a file and itself the same, and tells apart a file that lost the motion of its expressions", async () => {
  const tick = turningTick();
  const same = await mostApart(tick, tick, "fullPlayer");
  assert.equal(
    same.share,
    0,
    `the same file stands ${inPercent(same.share)} apart`,
  );
  // On the light player, the expression doesn't run, so the tick never turns.
  const { share } = await mostApart(tick, tick, "lightPlayer");
  assert.ok(
    share > shareApartAtMost,
    `the tick without its expression stands only ${inPercent(share)} apart`,
  );
});

test("the comparison tells apart a line of another color, and a faint file from none", async () => {
  const colored = await mostApart(sampleTick(), otherColorTick(), "fullPlayer");
  assert.ok(
    colored.share > shareApartAtMost,
    `the tick in red stands only ${inPercent(colored.share)} apart`,
  );
  const faint = await mostApart(
    sampleCovered(40),
    sampleCovered(0),
    "fullPlayer",
  );
  assert.ok(
    faint.share > shareApartAtMost,
    `the faint tick stands only ${inPercent(faint.share)} apart from none`,
  );
});

test("each baked motion icon moves as its original, frame by frame", async (testContext) => {
  if (originals.length === 0) {
    testContext.skip(withoutFiles);
    return;
  }
  for (const { name, bakingName } of originals) {
    assert.ok(
      existsSync(path.join(motionFolder, bakingName)),
      `${name} has no baked file. Bake it with pnpm motion:bake.`,
    );
    // The baked file plays for the same frames at the same rate, so no frame is left out.
    const timingOf = (data: unknown) => {
      const { fr, ip, op } = data as { fr: number; ip: number; op: number };
      return { fr, ip, op };
    };
    assert.deepEqual(
      timingOf(fileIn(bakingName)),
      timingOf(fileIn(name)),
      `${bakingName} doesn't play for the frames of ${name}. Bake it again with pnpm motion:bake.`,
    );
    const { share, frame } = await mostApart(
      fileIn(name),
      fileIn(bakingName),
      "lightPlayer",
    );
    assert.ok(
      share <= shareApartAtMost,
      `${bakingName} stands ${inPercent(share)} apart from ${name} at frame ${frame}. Bake it again with pnpm motion:bake.`,
    );
  }
});

test("every motion icon on Iconography draws under the script policy, with nothing blocked", async (testContext) => {
  if (originals.length === 0) {
    testContext.skip(withoutFiles);
    return;
  }
  // The page shows the icons only when every baked file it names is there.
  for (const key of keysOnPage) {
    assert.ok(
      existsSync(path.join(motionFolder, bakingNameOf(`${key}.json`) ?? "")),
      `The Iconography page names ${key}, which has no baked file. Place ${key}.json from Iconly in the motion folder and bake it with pnpm motion:bake.`,
    );
  }
  const visit = await browser.newPage();
  try {
    await visit.addInitScript(() => {
      const blocked: string[] = [];
      (window as unknown as { blocked: string[] }).blocked = blocked;
      document.addEventListener("securitypolicyviolation", (event) => {
        blocked.push(`${event.effectiveDirective} ${event.blockedURI}`);
      });
    });
    const response = await visit.goto(`${pagesAddress}/iconography`);
    const policy = response?.headers()["content-security-policy"] ?? "";
    assert.match(policy, /script-src /);
    assert.doesNotMatch(policy, /'unsafe-eval'/);
    await visit.locator("#motion").scrollIntoViewIfNeeded();
    await visit.waitForFunction(
      (count) => {
        const icons = [
          ...document.querySelectorAll<HTMLElement>(
            "#motion [data-slot=motion-icon]",
          ),
        ];
        return (
          icons.length === count &&
          icons.every((icon) => icon.dataset["state"] === "ready")
        );
      },
      keysOnPage.length,
      { timeout: 15_000 },
    );
    const blocked = await visit.evaluate(
      () => (window as unknown as { blocked: string[] }).blocked,
    );
    assert.deepEqual(blocked, []);
  } finally {
    await visit.close();
  }
});
