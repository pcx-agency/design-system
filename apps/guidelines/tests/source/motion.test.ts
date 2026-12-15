import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import {
  bakingNameOf,
  expressionPaths,
  expressionsInPrecompositions,
  fileOnceBaked,
  samplesKept,
} from "../../scripts/motion-baking.ts";
import type { Sample } from "../../scripts/motion-baking.ts";

import { sourceText, website } from "./website.ts";

// The motion icons: their files from Iconly, original or baked, never enter git, and the steps
// of the baking hold.

const root = join(website, "..", "..");

const git = function git(...pieces: string[]) {
  return execFileSync("git", pieces, { cwd: root, encoding: "utf8" });
};

// Whether a JSON file is a Lottie file: a frame rate, a first and an end frame, and layers.
const isLottieFile = function isLottieFile(name: string) {
  // The copy git holds, which a deleted or changed file on disk doesn't hide. A copy git can't
  // give fails the test.
  const text = git("show", `:${name}`);
  try {
    const data: unknown = JSON.parse(text);
    return (
      typeof data === "object" &&
      data !== null &&
      ["fr", "ip", "op", "layers"].every((key) => key in data)
    );
  } catch {
    return false;
  }
};

test("no file of a motion icon, original or baked, is tracked by git", () => {
  const inMotion = git("ls-files", "--", "apps/guidelines/public/motion");
  assert.equal(inMotion, "", "a file in the motion folder is tracked");
  // Each name comes as git holds it, ended by a null, so a name with any letter is read whole.
  const lottieInWebsite = git("ls-files", "-z", "--", "apps/guidelines/*.json")
    .split("\0")
    .filter((name) => name !== "" && isLottieFile(name));
  assert.deepEqual(
    lottieInWebsite,
    [],
    "a Lottie file of the website is tracked",
  );
});

test("git ignores the motion folder as a folder or as a link, so every file in it, baked or not", () => {
  const folder = "apps/guidelines/public/motion";
  // The command answers with the path when a rule ignores it, and fails when none does.
  assert.equal(git("check-ignore", "--no-index", folder).trim(), folder);
  // With no slash at the end, the rule also holds where the folder is a link, as in a worktree.
  const rules = readFileSync(join(root, ".gitignore"), "utf8").split("\n");
  assert.ok(rules.includes(folder));
});

test("the page plays the baked file of each icon, the name the bake script writes", () => {
  assert.equal(bakingNameOf("success.json"), "success.baked.json");
  assert.match(
    sourceText("components/iconography-data.ts"),
    /return `\$\{motionFolder\}\$\{key\}\.baked\.json`;/,
  );
  assert.equal(bakingNameOf("success.baked.json"), undefined);
  assert.equal(bakingNameOf("notes.txt"), undefined);
});

// A small file: one layer whose scale moves on an expression, and one plain property.
const sampleFile = {
  fr: 60,
  ip: 0,
  op: 4,
  layers: [
    {
      ks: {
        s: { a: 0, k: [100, 100, 100], x: "var $bm_rt = value;" },
        o: { a: 0, k: 100 },
      },
    },
  ],
};

test("the baking finds every expression, and refuses one inside a precomposition", () => {
  assert.deepEqual(expressionPaths(sampleFile), [["layers", 0, "ks", "s"]]);
  assert.deepEqual(expressionsInPrecompositions(sampleFile), []);
  const nested = {
    ...sampleFile,
    assets: [{ id: "a", layers: sampleFile.layers }],
  };
  assert.deepEqual(expressionsInPrecompositions(nested), [
    ["assets", 0, "layers", 0, "ks", "s"],
  ]);
});

test("a run of readings keeps its ends and its bends, and drops what a line holds", () => {
  const straight: Sample[] = [0, 1, 2, 3, 4].map((frame) => [
    frame,
    [frame * 10],
  ]);
  assert.deepEqual(
    samplesKept(straight).map(([frame]) => frame),
    [0, 4],
  );
  const bent: Sample[] = [
    [0, [0]],
    [1, [10]],
    [2, [20]],
    [3, [10]],
    [4, [0]],
  ];
  assert.deepEqual(
    samplesKept(bent).map(([frame]) => frame),
    [0, 2, 4],
  );
});

test("a baked file holds keyframes in place of each expression, and nothing else changes", () => {
  const readings: Sample[] = [
    [0, [50, 50, 100]],
    [2, [120.1234, 120.1234, 100]],
    [3, [100, 100, 100]],
  ];
  const { baked, unread } = fileOnceBaked(sampleFile, [readings]);
  assert.deepEqual(unread, []);
  assert.deepEqual(expressionPaths(baked), []);
  const layer = (baked as typeof sampleFile).layers[0];
  assert.deepEqual(layer?.ks.o, sampleFile.layers[0]?.ks.o);
  assert.deepEqual(layer?.ks.s, {
    a: 1,
    k: [
      { t: 0, s: [50, 50, 100], i: { x: [1], y: [1] }, o: { x: [0], y: [0] } },
      {
        t: 2,
        s: [120.12, 120.12, 100],
        i: { x: [1], y: [1] },
        o: { x: [0], y: [0] },
      },
      { t: 3, s: [100, 100, 100] },
    ],
  });
  // The original is left as it was.
  assert.equal(typeof sampleFile.layers[0]?.ks.s.x, "string");
});

test("a single reading is baked as a still value, never as a lone keyframe", () => {
  const { baked, unread } = fileOnceBaked(sampleFile, [[[0, [120, 120, 100]]]]);
  assert.deepEqual(unread, []);
  assert.deepEqual((baked as typeof sampleFile).layers[0]?.ks.s, {
    a: 0,
    k: [120, 120, 100],
  });
  const single = fileOnceBaked(sampleFile, [[[0, [45]]]]).baked;
  assert.deepEqual((single as typeof sampleFile).layers[0]?.ks.s, {
    a: 0,
    k: 45,
  });
});

test("a path that closes or changes its number of points as it moves keeps its expression and is named", () => {
  const path = (isClosed: boolean, points: number[][]) => ({
    shape: { c: isClosed, v: points, i: points, o: points },
  });
  const line = [
    [0, 0],
    [10, 10],
  ];
  const closing: Sample[] = [
    [0, path(false, line)],
    [1, path(true, line)],
    [2, path(false, line)],
  ];
  const growing: Sample[] = [
    [0, path(false, line)],
    [1, path(false, [...line, [20, 0]])],
  ];
  for (const readings of [closing, growing]) {
    const { baked, unread } = fileOnceBaked(sampleFile, [readings]);
    assert.equal(unread.length, 1);
    assert.match(
      unread[0] ?? "",
      /opens, closes or changes its number of points/,
    );
    assert.equal(expressionPaths(baked).length, 1);
  }
});
