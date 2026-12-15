import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { iconMeasures } from "../source/components/icon-measures.ts";
import {
  isMotionIconData,
  lastFrameOf,
  notFlatIn,
} from "../source/components/motion-icon-data.ts";
import { motionIconMeasures as measures } from "../source/components/motion-icon-measures.ts";

// The Motion icon, read from its source: a test can't run the component itself. Comments are
// cut away, so a note about a rule is not a breach. Its data is tried on a tick of thirty
// frames written by hand for these tests, never on a file of a set of icons.
const read = function read(path: string) {
  return readFileSync(new URL(path, import.meta.url), "utf8");
};
const code = read("../source/components/motion-icon.tsx").replace(
  /^\s*\/\/.*$/gm,
  "",
);
const stylesheet = read("../source/components.css").replace(
  /\/\*[\s\S]*?\*\//g,
  "",
);
const tick: unknown = JSON.parse(read("./fixtures/motion-icon-tick.json"));

test("the tick of the tests is a Lottie file the icon can play, flat, resting on its last frame", () => {
  assert.ok(isMotionIconData(tick));
  assert.deepEqual(notFlatIn(tick), []);
  assert.equal(lastFrameOf(tick), 29);
});

test("a file that is no Lottie file, or that is more than a flat line, is told apart", () => {
  assert.equal(isMotionIconData(null), false);
  assert.equal(isMotionIconData({ v: "5", layers: [] }), false);
  if (!isMotionIconData(tick)) return;
  const filled = structuredClone(tick) as unknown as {
    layers: { ddd: number; shapes: { it: { ty: string }[] }[] }[];
  };
  const [layer] = filled.layers;
  layer?.shapes[0]?.it.push({ ty: "fl" }, { ty: "gs" });
  if (layer) layer.ddd = 1;
  assert.deepEqual(notFlatIn(filled as unknown as typeof tick).sort(), [
    "a fill",
    "a layer in three dimensions",
    "a line with a gradient",
  ]);
});

test("a file with an effect the light player can't draw is no file the icon can play, while its controls are kept", () => {
  if (!isMotionIconData(tick)) return;
  const effectsGiven = (effects: unknown[], isInAsset = false) => {
    const copy = structuredClone(tick) as unknown as {
      layers: Record<string, unknown>[];
      assets: { id: string; layers: Record<string, unknown>[] }[];
    };
    if (isInAsset) {
      copy.assets = [{ id: "inner", layers: [{ ty: 4, ef: effects }] }];
    } else if (copy.layers[0]) {
      copy.layers[0].ef = effects;
    }
    return copy;
  };
  // A group of sliders for an expression, as the spring of an icon from Iconly keeps.
  const controls = [{ ty: 5, nm: "Elastic Controller", ef: [{ ty: 0 }] }];
  assert.ok(isMotionIconData(effectsGiven(controls)));
  // A transform, and a drop shadow inside a precomposition.
  assert.equal(
    isMotionIconData(effectsGiven([...controls, { ty: 35 }])),
    false,
  );
  assert.equal(isMotionIconData(effectsGiven([{ ty: 25 }], true)), false);
});

test("a fill inside a precomposition of the assets is found too", () => {
  if (!isMotionIconData(tick)) return;
  const nested = structuredClone(tick) as unknown as {
    assets: unknown[];
    layers: unknown[];
  };
  nested.assets = [
    { id: "inner", layers: [{ ty: 4, ddd: 0, shapes: [{ ty: "fl" }] }] },
  ];
  nested.layers = [{ ty: 0, ddd: 0 }];
  assert.deepEqual(notFlatIn(nested as unknown as typeof tick), ["a fill"]);
});

test("the measures are the large size of an icon, the least size of a Motion icon", () => {
  assert.equal(measures.size, iconMeasures.sizes.large);
  assert.equal(measures.line, iconMeasures.lines.large);
  assert.equal(measures.sizeClass, `size-${measures.size / 4}`);
  const [, classes = ""] =
    /const motionIconClasses =\s*"([^"]+)"/.exec(code) ?? [];
  assert.ok(classes.split(" ").includes(measures.sizeClass));
  assert.ok(classes.split(" ").includes("motion-icon"));
  // The size is also the least size, so a smaller size class from outside can't shrink it.
  const step = measures.size / 4;
  assert.ok(classes.split(" ").includes(`min-h-${step}`));
  assert.ok(classes.split(" ").includes(`min-w-${step}`));
});

test("the stylesheet gives every line the color of its words and one weight at every size", () => {
  const [, weight = ""] =
    /\.motion-icon svg \[stroke\] \{\s*stroke: currentColor;\s*stroke-width: ([\d.]+)px;\s*vector-effect: non-scaling-stroke;\s*\}/.exec(
      stylesheet,
    ) ?? [];
  assert.equal(Number(weight), measures.line);
  // The weight is fixed in pixels, never a share of the size.
  assert.doesNotMatch(stylesheet, /cqw/);
});

test("it plays once and rests, never loops, and holds still with reduced motion", () => {
  assert.match(code, /loop: false,/);
  assert.match(code, /autoplay: false,/);
  assert.doesNotMatch(code, /loop: true|setLoop|\.loop\b/);
  assert.match(code, /"\(prefers-reduced-motion: reduce\)"/);
  assert.match(code, /loaded\.goToAndStop\(lastFrameOf\(data\), true\);/);
  // The preference is read at each moment the icon would play, never kept from the load: every
  // `play()` and `goToAndPlay()` comes after a reading of it.
  assert.doesNotMatch(code, /const isStill =/);
  const plays = [...code.matchAll(/\.(?:play|goToAndPlay)\(/g)];
  assert.equal(plays.length, 3);
  for (const play of plays) {
    const before = code.slice(0, play.index);
    const reading = before.lastIndexOf("isMotionReduced()");
    // The function the play stands in begins at the last arrow before it.
    const opening = before.lastIndexOf("=>");
    assert.ok(
      reading > opening,
      `a play at ${String(play.index)} reads no preference before it`,
    );
  }
  // When the preference turns on, the icon stops on its last frame at once.
  assert.match(code, /motion\.addEventListener\("change", onMotionChange\);/);
  assert.match(
    code,
    /motion\.removeEventListener\("change", onMotionChange\);/,
  );
  assert.match(code, /if \(motion\.matches\) rest\?\.\(\);/);
});

test("it plays in view only when the share in view is reached", () => {
  assert.match(code, /threshold: shareInView/);
  assert.match(
    code,
    /entry\.isIntersecting &&\s*entry\.intersectionRatio >= shareInView/,
  );
});

test("any change of the count of plays plays once more, and a change while it loads waits", () => {
  // The count is compared with the last one seen, never with zero, so a change to zero plays.
  assert.match(code, /if \(plays === lastPlays\.current\) return;/);
  assert.doesNotMatch(code, /plays === 0/);
  // Before the file is drawn, the play waits, and stands for the first play: once, not twice.
  assert.match(
    code,
    /if \(item === null\) \{\s*isPlayPending\.current = true;/,
  );
  assert.match(
    code,
    /if \(isPlayPending\.current \|\| start === "at-once"\) \{\s*isPlayPending\.current = false;\s*loaded\.play\(\);\s*return;/,
  );
  // The icon is handed to the count only once it is drawn.
  assert.match(
    code,
    /addEventListener\("DOMLoaded", \(\) => \{\s*animation\.current = loaded;/,
  );
});

test("the player is loaded only when an icon draws, in its light build in SVG, which runs no expression", () => {
  assert.match(
    code,
    /await import\("lottie-web\/build\/player\/lottie_light"\)/,
  );
  assert.doesNotMatch(code, /lottie_svg|lottie_canvas|lottie_html|lottie\.min/);
  assert.doesNotMatch(code, /^import [^;]*lottie/m);
  assert.match(code, /renderer: "svg",/);
  const pack = JSON.parse(read("../package.json")) as {
    dependencies: Record<string, string>;
  };
  assert.match(pack.dependencies["lottie-web"] ?? "", /^\d+\.\d+\.\d+$/);
});

test("it is hidden from a screen reader unless it has a label, and draws nothing it can't read", () => {
  assert.match(code, /role=\{isNamed \? "img" : undefined\}/);
  assert.match(code, /aria-label=\{isNamed \? label : undefined\}/);
  assert.match(code, /aria-hidden=\{isNamed \? undefined : true\}/);
  assert.match(code, /hidden=\{state === "failed"\}/);
});
