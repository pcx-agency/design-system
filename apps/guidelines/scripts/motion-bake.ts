import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import path from "node:path";

import { openBrowser } from "../tests/rendered/chrome.ts";

import {
  bakingNameOf,
  expressionPaths,
  expressionsInPrecompositions,
  fileOnceBaked,
  objectAt,
  stepsPerFrame,
} from "./motion-baking.ts";
import type { Sample } from "./motion-baking.ts";
import { say, website } from "./serve.ts";

// Bakes every Lottie file in `public/motion`: each plays once in Chrome on the full player of
// Lottie, which runs expressions, and what each expression gives is written as plain keyframes
// in a baked file beside the original, such as `success.baked.json` beside `success.json`. The
// original stays. The website plays the baked files on the light player, which runs no
// expression, so its script policy needs no eval. The files come from Iconly and stay out of
// git, baked or not.

const motionFolder = path.join(website, "public", "motion");

// The full player, which runs expressions, from the package that plays the icons, so the
// baking reads the same version.
const expressionPlayer = createRequire(
  path.join(website, "..", "..", "packages", "design-system", "package.json"),
).resolve("lottie-web/build/player/lottie_svg.min.js");

// Plays a file once on the full player and reads each tagged property at every step, in the
// units of the file. Runs in the page, so it stands alone.
const readingsInPage = async function readingsInPage({
  data,
  steps,
}: {
  data: unknown;
  steps: number;
}) {
  type Tagged = { bakingIndex?: number };
  type Property = {
    data?: Tagged & { ks?: Tagged; pt?: Tagged };
    keyframes?: Tagged;
    v: unknown;
    mult?: number;
  };
  // The player is read by the names of its methods, which are the names of Lottie.
  type Methods = Record<string, (...values: unknown[]) => unknown>;
  const call = (target: unknown, method: string, ...values: unknown[]) =>
    (target as Methods)[method]?.(...values);
  const { lottie } = window as unknown as { lottie: unknown };
  const file = data as { ip: number; op: number };
  // A path with keyframes keeps only its list of keyframes, so the tag goes on that list too.
  const tagKeyframes = (node: unknown) => {
    if (node === null || typeof node !== "object") return;
    const tagged = node as Tagged & { k?: unknown };
    if (tagged.bakingIndex !== undefined && Array.isArray(tagged.k)) {
      (tagged.k as Tagged).bakingIndex = tagged.bakingIndex;
    }
    for (const child of Object.values(node)) tagKeyframes(child);
  };
  tagKeyframes(data);
  const stage = document.createElement("div");
  stage.style.width = "512px";
  stage.style.height = "512px";
  document.body.replaceChildren(stage);
  const animation = call(lottie, "loadAnimation", {
    container: stage,
    renderer: "svg",
    loop: false,
    autoplay: false,
    animationData: data,
  }) as { renderer: unknown };
  // The player either draws the file or says it can't, and a file it never draws fails too.
  await new Promise<void>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject(new Error("The player didn't draw it within 15 seconds."));
    }, 15_000);
    call(animation, "addEventListener", "DOMLoaded", () => {
      clearTimeout(timer);
      resolve();
    });
    for (const failure of ["error", "data_failed"]) {
      call(animation, "addEventListener", failure, (event: unknown) => {
        clearTimeout(timer);
        const cause = (event as { nativeError?: unknown } | undefined)
          ?.nativeError;
        reject(new Error(`The player can't draw it. ${String(cause ?? "")}`));
      });
    }
  });
  // Each property the player built from a tagged object, found by walking what it built.
  const found = new Map<number, Property>();
  const seen = new Set<object>();
  const queue: unknown[] = [animation.renderer];
  while (queue.length > 0) {
    const node = queue.pop();
    if (node === null || typeof node !== "object" || seen.has(node)) continue;
    if (node instanceof Node || ArrayBuffer.isView(node)) continue;
    seen.add(node);
    const property = node as Property;
    // A path keeps as its data the shape or the mask that holds it, so its tag sits one step
    // further in, on the path itself.
    const isPath =
      typeof property.v === "object" &&
      property.v !== null &&
      "_length" in property.v;
    const index = isPath
      ? (property.data?.ks?.bakingIndex ??
        property.data?.pt?.bakingIndex ??
        property.keyframes?.bakingIndex)
      : property.data?.bakingIndex;
    if (index !== undefined && "v" in property && !found.has(index)) {
      found.set(index, property);
    }
    for (const [key, child] of Object.entries(node)) {
      if (key !== "comp" && key !== "globalData") queue.push(child);
    }
  }
  // The player keeps some values in its own units, such as a rotation in radians, and its
  // multiplier takes them back to the units of the file.
  const valueOf = (property: Property) => {
    const { v } = property;
    const mult = property.mult ?? 1;
    if (typeof v === "number") return [v / mult];
    if (Array.isArray(v) || ArrayBuffer.isView(v)) {
      return Array.from(v as ArrayLike<number>, (number) => number / mult);
    }
    const shape = v as {
      c: boolean;
      v: number[][];
      i: number[][];
      o: number[][];
    };
    // The lists of a path hold spare points past its length.
    const length = (v as Record<string, number>)["_length"];
    const points = (list: number[][]) =>
      list.slice(0, length).map((point) => [...point]);
    // The player holds each tangent as a point of the drawing, where a file holds it from its
    // vertex, so the vertex is taken back out.
    const tangents = (list: number[][]) =>
      points(list).map((point, place) => {
        const vertex = shape.v[place] ?? [];
        return point.map((number, axis) => number - (vertex[axis] ?? 0));
      });
    return {
      shape: {
        c: shape.c,
        v: points(shape.v),
        i: tangents(shape.i),
        o: tangents(shape.o),
      },
    };
  };
  const readings: Record<number, [number, unknown][]> = {};
  for (const index of found.keys()) readings[index] = [];
  for (let step = file.ip * steps; step <= (file.op - 1) * steps; step += 1) {
    const frame = step / steps;
    call(animation, "goToAndStop", frame - file.ip, true);
    for (const [index, property] of found) {
      readings[index]?.push([frame, valueOf(property)]);
    }
  }
  call(animation, "destroy");
  return readings;
};

const main = async function main() {
  let names: string[];
  try {
    names = readdirSync(motionFolder).filter(
      (name) => bakingNameOf(name) !== undefined,
    );
  } catch {
    names = [];
  }
  if (names.length === 0) {
    say(
      "No Lottie file to bake: place the files from Iconly in apps/guidelines/public/motion first.",
    );
    return 1;
  }
  const browser = await openBrowser();
  let code = 0;
  try {
    const page = await browser.newPage();
    await page.addScriptTag({ path: expressionPlayer });
    for (const name of names) {
      const original: unknown = JSON.parse(
        readFileSync(path.join(motionFolder, name), "utf8"),
      );
      const inPrecompositions = expressionsInPrecompositions(original);
      if (inPrecompositions.length > 0) {
        say(
          `${name}: not baked. Its expressions sit inside a precomposition, whose time the baking doesn't read.`,
        );
        code = 1;
        continue;
      }
      const tagged = structuredClone(original);
      const paths = expressionPaths(tagged);
      paths.forEach((trail, index) => {
        objectAt(tagged, trail)["bakingIndex"] = index;
      });
      let readings: Awaited<ReturnType<typeof readingsInPage>>;
      try {
        readings = await page.evaluate(readingsInPage, {
          data: tagged,
          steps: stepsPerFrame,
        });
      } catch (error) {
        say(
          `${name}: not baked. ${error instanceof Error ? error.message : String(error)}`,
        );
        code = 1;
        continue;
      }
      const samples = paths.map(
        (_trail, index) => readings[index] as Sample[] | undefined,
      );
      const { baked, unread } = fileOnceBaked(original, samples);
      const bakingName = bakingNameOf(name) as string;
      writeFileSync(path.join(motionFolder, bakingName), JSON.stringify(baked));
      say(
        `${name}: ${paths.length - unread.length} of ${paths.length} expressions baked into ${bakingName}.`,
      );
      if (unread.length > 0) {
        say(
          `  Not baked, so kept as they are: ${unread.join("; ")}. The light player skips them, so the baked file doesn't move as its original.`,
        );
        code = 1;
      }
    }
  } finally {
    await browser.close();
  }
  return code;
};

process.exitCode = await main();
