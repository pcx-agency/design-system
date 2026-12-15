// The steps of baking a motion icon that need no browser, so a test can run them.
//
// A Lottie file from Iconly moves on expressions, the scripts After Effects runs for a spring.
// The Motion icon plays a file on the light player of Lottie, which runs no expression, so the
// script policy of the website needs no eval. A baked file holds what each expression gave, read
// four times a frame on the full player, as plain keyframes, and nothing else of the file
// changes. The baking reads the properties that carry an expression, not the names of icons, so
// it works on any Lottie file.

import { readFileSync, rmSync, writeFileSync } from "node:fs";
import path from "node:path";

// The rule the Motion icon keeps before it plays a file, read from the source of the package,
// so the baking needs no build of it first.
import { isMotionIconData } from "../../../packages/design-system/source/components/motion-icon-data.ts";

// The ending of a baked file, written beside its original: `success.json` is baked into
// `success.baked.json`.
export const bakingSuffix = ".baked.json";

// How many times a frame each expression is read. Between two readings the keyframes run in a
// straight line, so four readings a frame keep the spring between the frames a screen draws.
export const stepsPerFrame = 4;

// The largest drift, in the units of each property, a dropped keyframe may leave: a pixel, a
// degree or a percent of the file. A reading that a straight line between the readings kept on
// either side holds within it is dropped, which keeps a baked file small.
export const bakingTolerance = 0.005;

// The places of a number kept in a baked file. With the tolerance, a value drifts by a
// hundredth of a unit at the most, a thousandth of a pixel on an icon of 48 pixels.
const placesKept = 2;

// The name of the baked file of an original, or undefined for a file that is already baked.
export const bakingNameOf = function bakingNameOf(name: string) {
  if (name.endsWith(bakingSuffix) || !name.endsWith(".json")) return undefined;
  return `${name.slice(0, -".json".length)}${bakingSuffix}`;
};

// A path of keys from the top of a file down to one of its objects.
export type KeyTrail = (string | number)[];

// The value of a property at one reading: its numbers, or the points of a path.
export type ShapeValue = {
  c: boolean;
  v: number[][];
  i: number[][];
  o: number[][];
};
export type ValueRead = number[] | { shape: ShapeValue };

// One reading: the frame, and the value the expression gave there.
export type Sample = [frame: number, value: ValueRead];

type Node = unknown;

const isRecord = function isRecord(value: Node): value is Record<string, Node> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
};

// Every property that carries an expression, by its path, in the order the file holds them.
export const expressionPaths = function expressionPaths(data: Node) {
  const paths: KeyTrail[] = [];
  const walk = (node: Node, trail: KeyTrail) => {
    if (Array.isArray(node)) {
      node.forEach((child: Node, index) => {
        walk(child, [...trail, index]);
      });
      return;
    }
    if (!isRecord(node)) return;
    if (typeof node["x"] === "string" && "k" in node) paths.push(trail);
    for (const [key, child] of Object.entries(node))
      walk(child, [...trail, key]);
  };
  walk(data, []);
  return paths;
};

// The expressions inside a precomposition. Its keyframes count in the time of the
// precomposition, not of the file, so a reading of the file can't be written there as it is.
// The baking refuses such a file rather than move it wrong.
export const expressionsInPrecompositions =
  function expressionsInPrecompositions(data: Node) {
    return expressionPaths(data).filter((trail) => trail[0] === "assets");
  };

// The object a path leads to.
export const objectAt = function objectAt(data: Node, trail: KeyTrail) {
  let node = data;
  for (const key of trail) {
    node = (node as Record<string | number, Node>)[key];
  }
  if (!isRecord(node)) throw new Error(`No object at ${trail.join("/")}`);
  return node;
};

// The numbers of a value in one flat list, so two readings compare number by number.
const numbersOf = function numbersOf(value: ValueRead) {
  if (Array.isArray(value)) return value;
  const { v, i, o } = value.shape;
  return [v, i, o].flat(2);
};

// The readings a straight line can't stand in for: the first and the last always, and each
// reading that a line from the last one kept to the next one misses by more than the
// tolerance, for that reading or any dropped since the last one kept.
export const samplesKept = function samplesKept(
  samples: Sample[],
  tolerance: number = bakingTolerance,
) {
  const first = samples.at(0);
  const last = samples.at(-1);
  if (first === undefined || last === undefined || samples.length <= 2) {
    return [...samples];
  }
  const kept: Sample[] = [first];
  let from = 0;
  for (let index = 1; index < samples.length - 1; index += 1) {
    const start = samples[from] as Sample;
    const end = samples[index + 1] as Sample;
    const [openingNumbers, closingNumbers] = [
      numbersOf(start[1]),
      numbersOf(end[1]),
    ];
    const isHeld = samples
      .slice(from + 1, index + 1)
      .every(([frame, value]) => {
        const share = (frame - start[0]) / (end[0] - start[0]);
        return numbersOf(value).every((number, place) => {
          const begin = openingNumbers[place] ?? number;
          const line =
            begin + ((closingNumbers[place] ?? number) - begin) * share;
          return Math.abs(line - number) <= tolerance;
        });
      });
    if (!isHeld) {
      kept.push(samples[index] as Sample);
      from = index;
    }
  }
  kept.push(last);
  return kept;
};

const numberRounded = function numberRounded(number: number) {
  const scale = 10 ** placesKept;
  return Math.round(number * scale) / scale;
};

const valueRounded = function valueRounded(value: ValueRead) {
  if (Array.isArray(value)) return value.map(numberRounded);
  const pointsRounded = (points: number[][]) =>
    points.map((point) => point.map(numberRounded));
  const { c, v, i, o } = value.shape;
  return [{ c, v: pointsRounded(v), i: pointsRounded(i), o: pointsRounded(o) }];
};

// The keyframes of a run of readings: each runs in a straight line to the next, and the last
// holds.
export const keyframesOf = function keyframesOf(samples: Sample[]) {
  const kept = samplesKept(samples);
  return kept.map(([frame, value], index) => {
    const s = valueRounded(value);
    if (index === kept.length - 1) return { t: frame, s };
    return { t: frame, s, i: { x: [1], y: [1] }, o: { x: [0], y: [0] } };
  });
};

// Whether the readings of a path keep it open or closed, and keep its number of points, as
// keyframes that run in a straight line need.
const isSteadyShape = function isSteadyShape(samples: Sample[]) {
  const shapes = samples.map(([, value]) =>
    Array.isArray(value) ? undefined : value.shape,
  );
  const [first] = shapes;
  if (first === undefined) return true;
  return shapes.every(
    (shape) =>
      shape !== undefined &&
      shape.c === first.c &&
      shape.v.length === first.v.length,
  );
};

// A copy of a file with each expression replaced by the keyframes of its readings. The
// readings come in the order of `expressionPaths`. A property that can't be baked keeps its
// expression, which the light player skips, and is named in the answer with the reason: it has
// no readings, or its path opens, closes or changes its number of points as it moves.
export const fileOnceBaked = function fileOnceBaked(
  original: Node,
  samples: (Sample[] | undefined)[],
) {
  const baked = structuredClone(original);
  const unread: string[] = [];
  expressionPaths(original).forEach((trail, index) => {
    const readings = samples[index];
    if (readings === undefined || readings.length === 0) {
      unread.push(`${trail.join("/")}, which has no readings`);
      return;
    }
    if (!isSteadyShape(readings)) {
      unread.push(
        `${trail.join("/")}, whose path opens, closes or changes its number of points as it moves`,
      );
      return;
    }
    const property = objectAt(baked, trail);
    const keyframes = keyframesOf(readings);
    const [only] = keyframes;
    if (keyframes.length === 1 && only !== undefined) {
      // One reading is a still value, written as a file writes one: a path or a single number
      // on its own, and a value of more numbers as its list. A lone keyframe would leave the
      // player nothing to run to.
      const [single] = only.s;
      property["k"] =
        only.s.length === 1 && single !== undefined ? single : only.s;
      property["a"] = 0;
    } else {
      property["k"] = keyframes;
      property["a"] = 1;
    }
    delete property["x"];
  });
  return { baked, unread };
};

// What the full player read for each property that carries an expression, by its place in the
// list of the expressions of a file. The page gives back plain data, read as samples.
export type ReadingsOf = (tagged: Node) => Promise<Record<number, unknown[]>>;

// Bakes one file of a folder: tags each property that carries an expression, has the full
// player read them, and writes the baked file beside the original. A baked file of an earlier
// run goes first, so a refused or failed bake leaves none, and the page plays no stale motion.
// Only a file baked whole is written: one with an expression the baking can't bake, which the
// light player would skip, or one the Motion icon would refuse, is not. The lines say what
// happened, and hasFailed is true when no baked file is written.
export const bakeFile = async function bakeFile(
  folder: string,
  name: string,
  readingsOf: ReadingsOf,
): Promise<{ lines: string[]; hasFailed: boolean }> {
  const bakingName = bakingNameOf(name);
  if (bakingName === undefined) {
    return {
      lines: [`${name}: not baked. It is a baked file, or no JSON file.`],
      hasFailed: true,
    };
  }
  rmSync(path.join(folder, bakingName), { force: true });
  const refused = (reason: string) => ({
    lines: [`${name}: not baked. ${reason}`],
    hasFailed: true,
  });
  let original: Node;
  try {
    original = JSON.parse(readFileSync(path.join(folder, name), "utf8"));
  } catch (error) {
    return refused(error instanceof Error ? error.message : String(error));
  }
  if (expressionsInPrecompositions(original).length > 0) {
    return refused(
      "Its expressions sit inside a precomposition, whose time the baking doesn't read.",
    );
  }
  const tagged = structuredClone(original);
  const paths = expressionPaths(tagged);
  paths.forEach((trail, index) => {
    objectAt(tagged, trail)["bakingIndex"] = index;
  });
  let readings: Record<number, unknown[]>;
  try {
    readings = await readingsOf(tagged);
  } catch (error) {
    return refused(error instanceof Error ? error.message : String(error));
  }
  const { baked, unread } = fileOnceBaked(
    original,
    paths.map((_trail, index) => readings[index] as Sample[] | undefined),
  );
  if (unread.length > 0) {
    return refused(
      `${unread.length} of ${paths.length} expressions can't be baked: ${unread.join("; ")}. The light player would skip them, so the baked file wouldn't move as its original, and it isn't written.`,
    );
  }
  if (!isMotionIconData(baked)) {
    return refused(
      "The Motion icon would refuse the baked file and draw nothing, so it isn't written. A layer that draws an effect, such as a shadow, is one cause, and a missing frame rate, frame or size is another.",
    );
  }
  writeFileSync(path.join(folder, bakingName), JSON.stringify(baked));
  return {
    lines: [
      `${name}: ${paths.length} of ${paths.length} expressions baked into ${bakingName}.`,
    ],
    hasFailed: false,
  };
};
