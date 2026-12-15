import { color } from "@pcx.agency/design-system/color";
import { Toggle } from "@pcx.agency/design-system/components/toggle";
import { logoMeasures } from "@pcx.agency/design-system/logo";
import type { CSSProperties } from "react";

import { ExampleIconPause } from "./example-icons";
import { bar, construction } from "./logo";
import {
  circleLooks,
  fine,
  grid,
  squares,
  guide,
  level,
  line,
  measure,
  placeIn,
  ruleOf,
  turning,
  viewBoxOf,
} from "./logo-lines";
import type { View } from "./logo-lines";
import { inBars } from "./logo-words";
import { inWords } from "./opening-facts";
import { Section } from "./section";

const { logo } = color;
const { width, height, levels, axis, circles, ends, pieces } = construction;

// The grid of the drawing: squares of a quarter of a bar, and the squares of whole bars.
const quarter = bar / 4;

// The window of the main drawing: the mark, the circles that rise over it, and room at each
// side for a measure or a name.
const view: View = {
  left: -3.25 * bar,
  top: -3.2 * bar,
  width: width + 6.5 * bar,
  height: height + 5.6 * bar,
};
const place = placeIn(view);

// The box of the mark. The grid of the main drawing stands under the mark alone.
const box: View = { left: 0, top: 0, width, height };

const middle = (levels.braceFoot + levels.bracketTop) / 2;

// The two sizes of circle the curves of the mark follow, by name.
const sizes = { large: "Large circle", small: "Small circle" } as const;

// What a circle draws, by where it stands.
const places = {
  flare: "Flare",
  notch: "Notch",
  outer: "Outer corner",
  inner: "Inner corner",
  end: "Round end",
} as const;

// The curves of the mark, one at a time: each arc with the circle it is an arc of, in the order
// the outline runs, from the tip of the point around the brace and then around the bracket.
// The main drawing shows them in turn. A round end is too small to tell apart at its size, so
// the drawing of the round end shows it.
const turns = pieces.flatMap((piece) =>
  piece.steps.flatMap((step, index) => {
    if (step.kind !== "arc" || step.circle.radius === logoMeasures.end) {
      return [];
    }
    const from = index === 0 ? piece.start : piece.steps[index - 1]?.to;
    const { circle, to } = step;
    const size: keyof typeof sizes =
      circle.radius === logoMeasures.large ? "large" : "small";
    return [
      {
        key: `${circle.x} ${circle.y}`,
        circle,
        size,
        place: places[circle.role],
        // The two places the arc runs between, where it meets its neighbors.
        joins: [from ?? piece.start, to],
        arc: `M${from?.x ?? 0} ${from?.y ?? 0}A${circle.radius} ${circle.radius} 0 0 ${step.isClockwise ? 1 : 0} ${to.x} ${to.y}`,
      },
    ];
  }),
);

// The turn of a part, for the stylesheet to time.
const turnOf = function turnOf(index: number) {
  return { "--turn": index } as CSSProperties;
};

const circlesLarge = circles.filter(
  (circle) => circle.radius === logoMeasures.large,
);
const circlesSmall = circles.filter(
  (circle) => circle.radius === logoMeasures.small,
);

// Whole bars along a measure, each a tick.
const bars = function bars(length: number) {
  return Array.from(
    { length: Math.ceil(length / bar) - 1 },
    (_, index) => (index + 1) * bar,
  );
};

// The measures of the main drawing: the height, the width, and the place of the point.
const tick = bar / 6;
const rules = {
  height: { x: -1.5 * bar },
  width: { y: height + 1.2 * bar },
  point: { y: -2.2 * bar },
};
const ruleLines = [
  ruleOf({
    from: { x: rules.height.x, y: 0 },
    to: { x: rules.height.x, y: height },
    tick,
    marks: bars(height),
  }),
  ruleOf({
    from: { x: 0, y: rules.width.y },
    to: { x: width, y: rules.width.y },
    tick,
    marks: bars(width),
  }),
  ruleOf({
    from: { x: 0, y: rules.point.y },
    to: { x: axis, y: rules.point.y },
    tick,
    marks: bars(axis),
  }),
].join("");

// The names of the measures, each beside its line.
const measures = [
  {
    key: "height",
    name: inBars(height),
    x: rules.height.x - bar * 0.5,
    y: height / 2,
    look: "-translate-1/2 -rotate-90",
  },
  {
    key: "width",
    name: inBars(width),
    x: width / 2,
    y: rules.width.y + bar * 0.55,
    look: "-translate-1/2",
  },
  {
    key: "point",
    name: inBars(axis),
    x: axis / 2,
    y: rules.point.y - bar * 0.55,
    look: "-translate-1/2",
  },
];

// What stands between two levels, named beside the mark, each after a short line.
const names = [
  { name: "Point", y: levels.braceTop / 2 },
  { name: "Brace", y: (levels.braceTop + levels.braceFoot) / 2 },
  { name: "Gap", y: middle },
  { name: "Bracket", y: (levels.bracketTop + levels.foot) / 2 },
];
const leads = names
  .map((entry) => `M${width + bar * 0.4} ${entry.y}h${bar * 0.4}`)
  .join("");

// The window of a small drawing. The mark stands in its middle, with the same room over it
// as under it, and the circles that rise over the mark stand in that room.
const small: View = {
  left: -1.25 * bar,
  top: -2 * bar,
  width: width + 2.5 * bar,
  height: height + 4 * bar,
};

// The window on the ends of two arms, enlarged: the right end of the brace over the right end
// of the bracket, with the gap between them in the middle of the window. It has the shape of
// the other small drawings.
const closeWidth = 2.6 * bar;
const closeHeight = (closeWidth * small.height) / small.width;

// The measure of the gap stands in the gap, from one round end to the other. The gap counts
// in round ends, with a tick at each.
const gapRule = { x: width - logoMeasures.end };
const across = logoMeasures.end * 2;
const endsInGap = logoMeasures.gap / across;
const gapInEnds = `${inWords(endsInGap)} round ends`;

const close: View = {
  left: gapRule.x - closeWidth / 2,
  top: middle - closeHeight / 2,
  width: closeWidth,
  height: closeHeight,
};
const placeClose = placeIn(close);

const outline = `${line} fill-ink/quiet stroke-ink stroke-(length:--line-strong)`;
const faint = "fill-ink/quiet";
const thin = `${line} fill-none stroke-ink stroke-(length:--line-hairline)`;

// The four parts the mark is drawn from, each with its measure and a drawing of its own.
const parts = [
  {
    key: "bar",
    term: "Bar",
    detail: "A sixth of the height",
    text: "The brace and the bracket are each one bar thick, and the point rises one bar.",
  },
  {
    key: "large",
    term: sizes.large,
    detail: `Radius of ${inBars(logoMeasures.large).toLowerCase()}`,
    text: "It draws the four outer corners, and the notch under the point.",
  },
  {
    key: "small",
    term: sizes.small,
    detail: `Radius of ${inBars(logoMeasures.small).toLowerCase()}`,
    text: "It draws the four inner corners, and the two flares beside the point.",
  },
  {
    key: "end",
    term: "Round end",
    detail: `${inBars(across)} across`,
    text: `It ends the point and each arm. The ends of the arms stand ${gapInEnds.toLowerCase()} apart.`,
  },
] as const;

type PartKey = (typeof parts)[number]["key"];

type PartDrawingProps = { part: PartKey };

// The drawing of one part: the mark, faint, with that part alone drawn over it.
const PartDrawing = function PartDrawing({ part }: PartDrawingProps) {
  if (part === "end") {
    return (
      <div className="relative">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox={viewBoxOf(close)}
          className="block h-auto w-full"
          aria-hidden="true">
          <path className={fine} d={squares(close, quarter, 4)} />
          <path className={level} d={squares(close, bar)} />
          <path d={logo.path} className={outline} />
          <path
            className={guide}
            d={`M${close.left} ${levels.braceEnd}h${close.width}M${close.left} ${levels.bracketEnd}h${close.width}`}
          />
          {ends.map((circle) => (
            <circle
              key={`${circle.x} ${circle.y}`}
              className={`${line} fill-accent stroke-ground stroke-(length:--line-strong)`}
              cx={circle.x}
              cy={circle.y}
              r={circle.radius}
            />
          ))}
          <path
            className={measure}
            d={ruleOf({
              from: { x: gapRule.x, y: levels.braceEnd },
              to: { x: gapRule.x, y: levels.bracketEnd },
              tick: bar / 20,
              marks: Array.from(
                { length: endsInGap - 1 },
                (_, index) => (index + 1) * across,
              ),
            })}
          />
        </svg>
        <span
          className="absolute -translate-1/2 bg-ground px-1.5 label whitespace-nowrap"
          style={placeClose(gapRule.x, middle)}
          aria-hidden="true">
          {gapInEnds}
        </span>
      </div>
    );
  }
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox={viewBoxOf(small)}
      className="block h-auto w-full"
      aria-hidden="true">
      {part === "bar" ? (
        <path className={level} d={squares(small, bar)} />
      ) : null}
      <path d={logo.path} className={faint} />
      {part === "bar"
        ? [levels.braceTop, levels.bracketTop].map((y) => (
            <rect
              key={y}
              className={`${line} fill-frame-ink/quiet stroke-frame-ink stroke-(length:--line-hairline)`}
              x={0}
              y={y}
              width={width}
              height={bar}
            />
          ))
        : null}
      {part === "large" || part === "small"
        ? (part === "large" ? circlesLarge : circlesSmall).map((circle) => (
            <circle
              key={`${circle.x} ${circle.y}`}
              className={`${line} stroke-(length:--line-hairline) ${circleLooks[part].stroke} ${circleLooks[part].wash}`}
              cx={circle.x}
              cy={circle.y}
              r={circle.radius}
            />
          ))
        : null}
      <path d={logo.path} className={thin} />
      {part === "bar" ? (
        <path
          className={measure}
          d={ruleOf({
            from: { x: -0.6 * bar, y: 0 },
            to: { x: -0.6 * bar, y: height },
            tick: bar / 5,
            marks: bars(height),
          })}
        />
      ) : null}
    </svg>
  );
};

const count = inWords(circles.length).toLowerCase();

// The construction of the mark: a grid of bars, straight edges, and the circles every curve
// is an arc of. The drawing is the construction the file of the mark is written from. Its
// circles show one at a time, each with its arc, in a loop a reader can pause. On paper and for
// reduced motion the drawing stands still, with every circle as a line.
export const LogoConstruction = function LogoConstruction() {
  return (
    <Section
      id="construction"
      title="Construction"
      text="The mark stands on a grid of bars. Every edge is straight, and every curve is an arc of a circle."
      isFlush>
      <div className="group/drawing">
        <div
          role="img"
          aria-label={`The outline of the mark on a grid of bars, with the ${count} circles its curves follow.`}
          className="relative overflow-hidden">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox={viewBoxOf(view)}
            className="block h-auto w-full"
            aria-hidden="true">
            <path className={grid} d={squares(box, bar)} />
            <rect className={level} width={width} height={height} />
            <path d={logo.path} className={outline} />
            {/* The place of the point, from its measure down to its tip. */}
            <path className={guide} d={`M${axis} ${rules.point.y}V0`} />
            {turns.map((turn, index) => (
              <g key={turn.key} className={turning} style={turnOf(index)}>
                <circle
                  className={`${line} stroke-(length:--line-hairline) ${circleLooks[turn.size].turn}`}
                  cx={turn.circle.x}
                  cy={turn.circle.y}
                  r={turn.circle.radius}
                />
                <path
                  d={turn.arc}
                  className={`${line} fill-none stroke-(length:--line-strong) [stroke-linecap:round] ${circleLooks[turn.size].stroke}`}
                />
                <circle
                  className={`still:hidden ${circleLooks[turn.size].dot}`}
                  cx={turn.circle.x}
                  cy={turn.circle.y}
                  r={bar / 20}
                />
                {turn.joins.map((join) => (
                  <circle
                    key={`${join.x} ${join.y}`}
                    className="fill-ink still:hidden"
                    cx={join.x}
                    cy={join.y}
                    r={bar / 20}
                  />
                ))}
              </g>
            ))}
            <path className={measure} d={ruleLines} />
            {/* The line before each name leaves with its name, where a phone has no room. */}
            <path className={`max-phone:hidden ${measure}`} d={leads} />
          </svg>
          {measures.map((entry) => (
            <span
              key={entry.key}
              className={`absolute bg-ground px-1.5 label whitespace-nowrap max-phone:hidden ${entry.look}`}
              style={place(entry.x, entry.y)}
              aria-hidden="true">
              {entry.name}
            </span>
          ))}
          {names.map((entry) => (
            <span
              key={entry.name}
              className="absolute -translate-y-1/2 bg-ground px-1.5 label max-phone:hidden"
              style={place(width + bar * 0.8, entry.y)}
              aria-hidden="true">
              {entry.name}
            </span>
          ))}
        </div>
        {/* Under the drawing: the name of the circle on show, and the toggle that holds the
            loop. Where the drawing stands still, the two sizes of circle are named, and the
            toggle leaves. On the narrowest phone the toggle stands under the name. */}
        <div className="flex min-h-8 flex-wrap items-center justify-between gap-x-6 gap-y-3 px-frame-padding pb-8">
          <div className="grid label" aria-hidden="true">
            {turns.map((turn, index) => (
              <p
                key={turn.key}
                className={`col-start-1 row-start-1 flex items-center gap-2 whitespace-nowrap still:hidden ${turning}`}
                style={turnOf(index)}>
                <i
                  className={`size-2 rounded-full ${circleLooks[turn.size].swatch}`}
                />
                <span className="text-ink">{sizes[turn.size]}</span>
                <span>{turn.place}</span>
              </p>
            ))}
            <p className="col-start-1 row-start-1 flex items-center gap-6 whitespace-nowrap moving:hidden">
              {(["large", "small"] as const).map((size) => (
                <span key={size} className="flex items-center gap-2">
                  <i
                    className={`size-2 rounded-full ${circleLooks[size].swatch}`}
                  />
                  {sizes[size]}
                </span>
              ))}
            </p>
          </div>
          <Toggle
            size="small"
            variant="outline"
            aria-label="Pause the drawing"
            className="still:hidden">
            <ExampleIconPause data-icon="inline-start" />
            Pause
          </Toggle>
        </div>
      </div>
      <ul className="grid grow grid-cols-2 gap-px border-t border-line bg-line max-phone:grid-cols-1">
        {parts.map((part) => (
          <li key={part.key} className="flex flex-col bg-ground">
            <div className="px-frame-padding pt-8 pb-2">
              <PartDrawing part={part.key} />
            </div>
            <div className="grow px-frame-padding pt-4 pb-8">
              {/* On a phone the measure stands under its name, where the two have no room in
                  one line. */}
              <div className="flex items-baseline justify-between gap-4 max-phone:flex-col max-phone:gap-1">
                <p className="text-sub-heading text-ink">{part.term}</p>
                <p className="label">{part.detail}</p>
              </div>
              <p className="mt-2 max-w-measure text-reading text-pretty text-muted-ink">
                {part.text}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
