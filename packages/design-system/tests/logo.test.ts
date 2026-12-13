import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { constructLogo, logoFile, logoMeasures } from "../source/logo.ts";
import type { LogoPlace, LogoStep } from "../source/logo.ts";
import { logoData } from "../source/outputs.ts";

// The mark is an exact construction: bars, straight edges and arcs of circles. These tests hold
// the file of the mark to that construction, and the construction to its own rules.

const mark = readFileSync(
  new URL("../assets/pcx-logo.svg", import.meta.url),
  "utf8",
);

const logo = constructLogo();
const { bar } = logoMeasures;
// A thousandth of a unit, in a mark of 1,500 units.
const exact = 0.002;

const distance = function distance(one: LogoPlace, other: LogoPlace) {
  return Math.hypot(one.x - other.x, one.y - other.y);
};

// The direction a step runs in at one of its places, as a pair of length one.
const direction = function direction(
  step: LogoStep,
  from: LogoPlace,
  at: LogoPlace,
) {
  if (step.kind === "line") {
    const length = distance(from, step.to);
    return {
      x: (step.to.x - from.x) / length,
      y: (step.to.y - from.y) / length,
    };
  }
  const turn = step.isClockwise ? 1 : -1;
  return {
    x: (-turn * (at.y - step.circle.y)) / step.circle.radius,
    y: (turn * (at.x - step.circle.x)) / step.circle.radius,
  };
};

test("the file of the mark is the construction, as one flat shape with no color", () => {
  assert.equal(mark, logoFile());
  assert.equal(mark.match(/<path/g)?.length, 1, "more than one path");
  assert.equal(logo.pieces.length, 2, "the mark is not two pieces");
  assert.doesNotMatch(mark, /fill=|stroke=|style=|gradient|filter/i);
  assert.equal(logoData().path, logo.path);
  assert.equal(logoData().viewBox, logo.viewBox);
});

test("every measure of the mark is a whole number of twelfths of a bar", () => {
  const { clearSpace, iconRoom, lineMargin, smallest, ...units } = logoMeasures;
  assert.ok(Number.isInteger(clearSpace) && clearSpace >= 1);
  assert.ok(Number.isInteger(lineMargin) && lineMargin >= 1);
  // Inside its icon the mark keeps more room than its clear space asks for.
  assert.equal((iconRoom * bar) % (bar / 12), 0, `the room is ${iconRoom}`);
  assert.ok(iconRoom > clearSpace);
  assert.equal(smallest % 2, 0);
  for (const [name, value] of Object.entries(units)) {
    assert.equal(value % (bar / 12), 0, `${name} is ${value}`);
  }
});

test("every measure of the mark is an even number of the units of its file", () => {
  const { clearSpace, iconRoom, lineMargin, smallest, ...units } = logoMeasures;
  // The rule of the owner for a measure: an even number, or 5.
  const follows = function follows(value: number) {
    return Number.isInteger(value) && (value % 2 === 0 || value === 5);
  };
  for (const [name, value] of Object.entries(units)) {
    assert.ok(follows(value), `${name} is ${value}`);
  }
  // A measure counted in bars follows the rule in the units of the file.
  for (const count of [clearSpace, iconRoom, lineMargin]) {
    assert.ok(follows(count * bar), `${count} bars`);
  }
  assert.ok(follows(smallest), `the smallest height is ${smallest}`);
});

test("counted in bars, every measure of the mark is even or ends in 5, and is exact", () => {
  const { width, height, point, large, small, end, gap, iconRoom } =
    logoMeasures;
  // The rule of the owner, on a number as it is written: its last digit is even, or is 5.
  const follows = function follows(count: number) {
    return /[024568]$/.test(String(count));
  };
  const counts = {
    "the height": height / bar,
    "the width": width / bar,
    "the place of the point": point / bar,
    "the radius of the large circle": large / bar,
    "the radius of the small circle": small / bar,
    "the room inside the icon": iconRoom,
  };
  for (const [name, count] of Object.entries(counts)) {
    // Exact: the number ends within two decimals, with nothing rounded away.
    assert.ok(Number.isInteger(count * 100), `${name}: ${count} is not exact`);
    assert.ok(follows(count), `${name}: ${count}`);
  }
  // Under one bar the round end is the unit: an even number of them makes the bar, and an
  // even number of them makes the gap.
  const across = 2 * end;
  for (const [name, units] of Object.entries({
    "the bar": bar,
    "the gap": gap,
  })) {
    const count = units / across;
    assert.ok(Number.isInteger(count) && count % 2 === 0, `${name}: ${count}`);
  }
});

test("the margin under a mark in a line sets the middle of the line in the gap of the mark", () => {
  const { height, braceTop, lineMargin } = logoMeasures;
  const { braceEnd, bracketEnd } = logo.levels;
  // The margin is the rise of the point, so the mark is lifted by half of that rise.
  assert.equal(lineMargin * bar, braceTop);
  const lineMiddle = (height + lineMargin * bar) / 2;
  assert.equal(lineMiddle, (braceTop + height) / 2, "the body of the mark");
  assert.equal(lineMiddle, (braceEnd + bracketEnd) / 2, "the gap of the mark");
});

test("the mark is six bars high, and its two bars are one bar thick", () => {
  const { height, braceTop, braceFoot, bracketTop } = logoMeasures;
  assert.equal(height, 6 * bar);
  assert.equal(braceTop, bar, "the point does not rise one bar");
  assert.equal(braceFoot - braceTop, bar, "the bar of the brace");
  assert.equal(height - bracketTop, bar, "the bar of the bracket");
  // The notch under the point is one bar under its tip.
  assert.deepEqual(logo.notch, { x: logoMeasures.point, y: bar });
});

test("the edges of the mark stand in order, and the gap stands around the middle", () => {
  const levels = Object.values(logo.levels);
  assert.deepEqual(
    levels,
    [...levels].sort((one, other) => one - other),
  );
  assert.equal(new Set(levels).size, levels.length, "two edges share a level");
  const { braceEnd, bracketEnd, braceFoot, bracketTop } = logo.levels;
  assert.equal(bracketEnd - braceEnd, logoMeasures.gap);
  assert.equal(braceEnd - braceFoot, bracketTop - bracketEnd);
});

test("every curve of the mark is an arc of one of its circles", () => {
  const known = new Set([...logo.circles, ...logo.ends]);
  let arcs = 0;
  for (const piece of logo.pieces) {
    let from = piece.start;
    for (const step of piece.steps) {
      if (step.kind === "arc") {
        arcs += 1;
        assert.ok(known.has(step.circle), "an arc follows an unlisted circle");
        for (const place of [from, step.to]) {
          assert.ok(
            Math.abs(distance(place, step.circle) - step.circle.radius) < exact,
            `${piece.name}: ${place.x} ${place.y} is off its circle`,
          );
        }
        // An arc is less than half a turn, as the file writes it.
        assert.ok(distance(from, step.to) < 2 * step.circle.radius);
      }
      from = step.to;
    }
    assert.ok(distance(from, piece.start) < exact, `${piece.name} is open`);
  }
  // Each circle and each round end is followed by one arc.
  assert.equal(arcs, known.size);
});

test("every edge leaves its neighbor in the same direction, apart from the notch", () => {
  const sharp: LogoPlace[] = [];
  for (const piece of logo.pieces) {
    const { steps } = piece;
    steps.forEach((step, index) => {
      const next = steps[(index + 1) % steps.length];
      const before = index === 0 ? piece.start : steps[index - 1]?.to;
      assert.ok(next && before);
      const arriving = direction(step, before, step.to);
      const leaving = direction(next, step.to, step.to);
      const turn = Math.hypot(arriving.x - leaving.x, arriving.y - leaving.y);
      if (turn > 2e-6) {
        sharp.push(step.to);
      }
    });
  }
  assert.deepEqual(sharp, [logo.notch]);
});

test("the mark follows twelve circles of two sizes, and five round ends of one size", () => {
  const count = function count(piece: string) {
    return logo.circles.filter((circle) => circle.piece === piece).length;
  };
  assert.equal(count("brace"), 8);
  assert.equal(count("bracket"), 4);
  assert.deepEqual(
    [...new Set(logo.circles.map((circle) => circle.radius))].sort(
      (one, other) => one - other,
    ),
    [logoMeasures.small, logoMeasures.large],
  );
  assert.equal(logo.ends.length, 5);
  assert.deepEqual(
    [...new Set(logo.ends.map((circle) => circle.radius))],
    [logoMeasures.end],
  );
});

test("the two sides of the mark mirror each other, and so do its two pairs of arms", () => {
  const { width } = logoMeasures;
  const middle = (logo.levels.braceFoot + logo.levels.bracketTop) / 2;
  const has = function has(x: number, y: number, radius: number) {
    return [...logo.circles, ...logo.ends].some(
      (circle) =>
        Math.abs(circle.x - x) < exact &&
        Math.abs(circle.y - y) < exact &&
        circle.radius === radius,
    );
  };
  const arms = [...logo.circles, ...logo.ends].filter(
    (circle) => circle.role === "outer" || circle.role === "inner",
  );
  const ends = logo.ends.filter((circle) => circle.x !== logo.axis);
  assert.equal(arms.length, 8);
  assert.equal(ends.length, 4);
  for (const circle of [...arms, ...ends]) {
    assert.ok(has(width - circle.x, circle.y, circle.radius), "side to side");
    assert.ok(
      has(circle.x, 2 * middle - circle.y, circle.radius),
      "arm to arm",
    );
  }
  // The circles beside and under the point mirror each other around its axis.
  for (const circle of logo.circles) {
    if (circle.role === "flare" || circle.role === "notch") {
      assert.ok(has(2 * logo.axis - circle.x, circle.y, circle.radius));
    }
  }
});

test("the mark fills its box, from its tip to its foot and from side to side", () => {
  const { width, height } = logoMeasures;
  const places = logo.pieces.flatMap((piece) => [
    piece.start,
    ...piece.steps.map((step) => step.to),
  ]);
  for (const place of places) {
    assert.ok(place.x >= 0 && place.x <= width, `${place.x} is outside`);
    assert.ok(place.y >= 0 && place.y <= height, `${place.y} is outside`);
  }
  const [tip] = logo.ends;
  assert.ok(tip);
  assert.equal(tip.y - tip.radius, 0, "the tip does not touch the top");
  assert.ok(places.some((place) => place.y === height));
  assert.ok(places.some((place) => place.x === 0));
  assert.ok(places.some((place) => place.x === width));
});

test("the construction refuses measures its circles can't meet with", () => {
  assert.throws(
    () => constructLogo({ ...logoMeasures, gap: logoMeasures.height }),
    /do not meet/,
  );
  assert.throws(
    () => constructLogo({ ...logoMeasures, large: logoMeasures.bar / 4 }),
    /do not meet/,
  );
});
