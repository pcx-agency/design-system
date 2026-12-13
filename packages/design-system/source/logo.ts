// The mark of PCX, as an exact construction. A bar is the thickness of the brace and of the
// bracket, and one sixth of the height of the mark. Every curve of the mark is an arc of a
// circle. Every arc and every straight edge leaves its neighbor in the same direction, apart
// from the notch under the point, which is the one sharp place of the mark.
//
// The rule of the owner for a measure is an even number, or a number that ends in 5. Counted
// in bars, the mark is 6 high and 12.5 wide, its point stands 3.25 from the left, and its two
// circles have a radius of 1.5 and of 1.25. Inside its icon the mark keeps 3.25 at each side.
// One bar is the unit. Two measures are under one bar, and count in round ends: 6 round ends
// make one bar, and the gap is 4 round ends high.

export const logoMeasures = {
  // The units of the file of the mark that make one bar. Every measure under it is in those
  // units, and is a whole number of twelfths of a bar.
  bar: 120,
  width: 1500,
  height: 720,
  // The axis of the point, from the left side.
  point: 390,
  // The levels of the bar of the brace and of the top of the bar of the bracket.
  braceTop: 120,
  braceFoot: 240,
  bracketTop: 600,
  // The open space between the ends of the brace and the ends of the bracket.
  gap: 80,
  // The radius of the large circle: an outer corner, and the two sides of the notch under
  // the point.
  large: 180,
  // The radius of the small circle: an inner corner, and the two flares beside the point.
  small: 150,
  // The radius of the circle of a round end: the tip of the point and the four ends of the
  // arms.
  end: 10,
  // The room kept clear on every side of the mark, in bars.
  clearSpace: 1,
  // The room the mark keeps at each side inside the icon of the brand, in bars. It is the
  // measure of the place of the point.
  iconRoom: 3.25,
  // The margin under a mark that stands in a line with other things, such as the links of a
  // bar, in bars. It is the rise of the point, so the middle of the line runs through the gap
  // of the mark, and the point rises over the line.
  lineMargin: 1,
  // The smallest height of the mark on a screen, in pixels.
  smallest: 16,
} as const;

export type LogoMeasures = Record<keyof typeof logoMeasures, number>;

export type LogoPlace = { x: number; y: number };

export type LogoCircle = LogoPlace & {
  piece: "brace" | "bracket";
  // Where the circle stands: beside the point, under it, at an outer or an inner corner, or
  // at a round end.
  role: "flare" | "notch" | "outer" | "inner" | "end";
  radius: number;
};

export type LogoStep =
  | { kind: "line"; to: LogoPlace }
  | { kind: "arc"; to: LogoPlace; circle: LogoCircle; isClockwise: boolean };

export type LogoPiece = {
  name: "brace" | "bracket";
  start: LogoPlace;
  steps: LogoStep[];
};

// The place a given length from one place, on the way to another.
const toward = function toward(
  from: LogoPlace,
  to: LogoPlace,
  length: number,
): LogoPlace {
  const size = Math.hypot(to.x - from.x, to.y - from.y);
  return {
    x: from.x + ((to.x - from.x) / size) * length,
    y: from.y + ((to.y - from.y) / size) * length,
  };
};

// A number of the path, to a thousandth of a unit, written so it ends in an even digit or a 5,
// as the owner's rule for numbers asks. Where the nearest thousandth would end in an odd digit,
// the next one toward the true value is taken, so a point moves at most a thousandth of a unit.
const fixed = function fixed(value: number): string {
  const nearest = Math.round(value * 1000);
  const side = value * 1000 >= nearest ? 1 : -1;
  for (const step of [0, side, -side, 2 * side, -2 * side]) {
    const written = String((nearest + step) / 1000);
    if ("024685".includes(written.at(-1) ?? "")) return written;
  }
  return String(nearest / 1000);
};

const writePath = function writePath(piece: LogoPiece): string {
  const steps = piece.steps.map((step) => {
    const to = `${fixed(step.to.x)} ${fixed(step.to.y)}`;
    if (step.kind === "line") {
      return `L${to}`;
    }
    const radius = fixed(step.circle.radius);
    return `A${radius} ${radius} 0 0 ${step.isClockwise ? 1 : 0} ${to}`;
  });
  // The last step of a piece is a straight edge back to its start, which closing the shape draws.
  const last = piece.steps.at(-1);
  const isClosing =
    last?.kind === "line" &&
    last.to.x === piece.start.x &&
    last.to.y === piece.start.y;
  const drawn = isClosing ? steps.slice(0, -1) : steps;
  return `M${fixed(piece.start.x)} ${fixed(piece.start.y)}${drawn.join("")}Z`;
};

export const constructLogo = function constructLogo(
  measures: LogoMeasures = logoMeasures,
) {
  const { bar, width, height, point, braceTop, braceFoot, bracketTop } =
    measures;
  const { gap, large, small, end } = measures;
  const middle = (braceFoot + bracketTop) / 2;
  const braceEnd = middle - gap / 2;
  const bracketEnd = middle + gap / 2;

  // A flare circle touches the top of the bar and the round end of the point.
  const flareY = braceTop - small;
  const flareReach = Math.sqrt((small + end) ** 2 - (end - flareY) ** 2);
  // The two circles under the point touch the foot of the bar, and cross on the axis at the
  // level of the top of the bar. Their crossing is the notch.
  const underY = braceFoot - large;
  const underReach = Math.sqrt(large ** 2 - (braceTop - underY) ** 2);
  // An inner corner circle touches the bar and the round end of its arm.
  const armReach =
    end +
    Math.sqrt((small + end) ** 2 - (braceFoot + small - braceEnd + end) ** 2);
  if (![flareReach, underReach, armReach].every(Number.isFinite)) {
    throw new Error("The circles of the mark do not meet with these measures.");
  }

  const circle = function circle(
    piece: LogoCircle["piece"],
    role: LogoCircle["role"],
    x: number,
    y: number,
    radius: number,
  ): LogoCircle {
    return { piece, role, x, y, radius };
  };
  const line = function line(x: number, y: number): LogoStep {
    return { kind: "line", to: { x, y } };
  };
  const arc = function arc(
    around: LogoCircle,
    to: LogoPlace,
    isClockwise: boolean,
  ): LogoStep {
    return { kind: "arc", to, circle: around, isClockwise };
  };

  const right = width;
  const tip = circle("brace", "end", point, end, end);
  const leftFlare = circle("brace", "flare", point - flareReach, flareY, small);
  const rightFlare = circle(
    "brace",
    "flare",
    point + flareReach,
    flareY,
    small,
  );
  const leftNotch = circle("brace", "notch", point - underReach, underY, large);
  const rightNotch = circle(
    "brace",
    "notch",
    point + underReach,
    underY,
    large,
  );
  const braceLeftOuter = circle(
    "brace",
    "outer",
    large,
    braceTop + large,
    large,
  );
  const braceRightOuter = circle(
    "brace",
    "outer",
    right - large,
    braceTop + large,
    large,
  );
  const braceLeftInner = circle(
    "brace",
    "inner",
    armReach,
    braceFoot + small,
    small,
  );
  const braceRightInner = circle(
    "brace",
    "inner",
    right - armReach,
    braceFoot + small,
    small,
  );
  const braceLeftEnd = circle("brace", "end", end, braceEnd - end, end);
  const braceRightEnd = circle(
    "brace",
    "end",
    right - end,
    braceEnd - end,
    end,
  );

  const bracketLeftEnd = circle("bracket", "end", end, bracketEnd + end, end);
  const bracketRightEnd = circle(
    "bracket",
    "end",
    right - end,
    bracketEnd + end,
    end,
  );
  const bracketLeftInner = circle(
    "bracket",
    "inner",
    armReach,
    bracketTop - small,
    small,
  );
  const bracketRightInner = circle(
    "bracket",
    "inner",
    right - armReach,
    bracketTop - small,
    small,
  );
  const bracketLeftOuter = circle(
    "bracket",
    "outer",
    large,
    height - large,
    large,
  );
  const bracketRightOuter = circle(
    "bracket",
    "outer",
    right - large,
    height - large,
    large,
  );

  // The brace, clockwise from the left of its tip.
  const brace: LogoPiece = {
    name: "brace",
    start: toward(tip, leftFlare, end),
    steps: [
      arc(tip, toward(tip, rightFlare, end), true),
      arc(rightFlare, { x: rightFlare.x, y: braceTop }, false),
      line(braceRightOuter.x, braceTop),
      arc(braceRightOuter, { x: right, y: braceRightOuter.y }, true),
      line(right, braceRightEnd.y),
      arc(braceRightEnd, toward(braceRightEnd, braceRightInner, end), true),
      arc(braceRightInner, { x: braceRightInner.x, y: braceFoot }, false),
      line(rightNotch.x, braceFoot),
      arc(rightNotch, { x: point, y: braceTop }, true),
      arc(leftNotch, { x: leftNotch.x, y: braceFoot }, true),
      line(braceLeftInner.x, braceFoot),
      arc(braceLeftInner, toward(braceLeftEnd, braceLeftInner, end), false),
      arc(braceLeftEnd, { x: 0, y: braceLeftEnd.y }, true),
      line(0, braceLeftOuter.y),
      arc(braceLeftOuter, { x: braceLeftOuter.x, y: braceTop }, true),
      line(leftFlare.x, braceTop),
      arc(leftFlare, toward(tip, leftFlare, end), false),
    ],
  };

  // The bracket, clockwise from the outside of its left end.
  const bracket: LogoPiece = {
    name: "bracket",
    start: { x: 0, y: bracketLeftEnd.y },
    steps: [
      arc(bracketLeftEnd, toward(bracketLeftEnd, bracketLeftInner, end), true),
      arc(bracketLeftInner, { x: bracketLeftInner.x, y: bracketTop }, false),
      line(bracketRightInner.x, bracketTop),
      arc(
        bracketRightInner,
        toward(bracketRightEnd, bracketRightInner, end),
        false,
      ),
      arc(bracketRightEnd, { x: right, y: bracketRightEnd.y }, true),
      line(right, bracketRightOuter.y),
      arc(bracketRightOuter, { x: bracketRightOuter.x, y: height }, true),
      line(bracketLeftOuter.x, height),
      arc(bracketLeftOuter, { x: 0, y: bracketLeftOuter.y }, true),
      line(0, bracketLeftEnd.y),
    ],
  };

  const pieces = [brace, bracket];
  return {
    viewBox: `0 0 ${width} ${height}`,
    left: 0,
    top: 0,
    width,
    height,
    bar,
    path: pieces.map(writePath).join(""),
    pieces,
    // The twelve circles the curves follow: eight of the brace and four of the bracket.
    circles: [
      leftFlare,
      rightFlare,
      leftNotch,
      rightNotch,
      braceLeftOuter,
      braceRightOuter,
      braceLeftInner,
      braceRightInner,
      bracketLeftInner,
      bracketRightInner,
      bracketLeftOuter,
      bracketRightOuter,
    ],
    // The five round ends: the tip of the point and the four ends of the arms.
    ends: [tip, braceLeftEnd, braceRightEnd, bracketLeftEnd, bracketRightEnd],
    // The levels of the edges, from the tip of the point to the foot.
    levels: {
      top: 0,
      braceTop,
      braceFoot,
      braceEnd,
      bracketEnd,
      bracketTop,
      foot: height,
    },
    axis: point,
    notch: { x: point, y: braceTop },
  };
};

export type LogoConstruction = ReturnType<typeof constructLogo>;

// The file of the mark: one flat shape, with no color of its own.
export const logoFile = function logoFile(): string {
  const { viewBox, path } = constructLogo();
  return [
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}">`,
    `  <path d="${path}" />`,
    "</svg>",
    "",
  ].join("\n");
};
