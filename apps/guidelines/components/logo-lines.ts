// What the drawings of the Logo page share: the window of a drawing, the place of a point in
// it, and the lines it is drawn with.

// Two decimals, so the server and the browser write the same number.
export const round = function round(value: number) {
  return Math.round(value * 100) / 100;
};

// The window of a drawing, in the units of the logo.
export type View = { left: number; top: number; width: number; height: number };

export const viewBoxOf = function viewBoxOf(view: View) {
  return `${view.left} ${view.top} ${view.width} ${view.height}`;
};

// Where a place of a drawing stands in its window, as the shares CSS positions by.
export const placeIn = function placeIn(view: View) {
  return function place(x: number, y: number) {
    return {
      left: `${round(((x - view.left) / view.width) * 100)}%`,
      top: `${round(((y - view.top) / view.height) * 100)}%`,
    };
  };
};

// Every line keeps its weight at every size of a drawing.
export const line = "[vector-effect:non-scaling-stroke]";

const hairline = `${line} fill-none stroke-(length:--line-hairline)`;

// The lines of a grid: the fine squares, and the squares of whole bars over them.
export const fine = `${hairline} stroke-line/60`;
export const grid = `${hairline} stroke-line`;
export const level = `${hairline} stroke-strong-line`;

// A guide: a dashed hairline, in the color of the frame.
export const guide = `${hairline} stroke-frame-ink [stroke-dasharray:calc(var(--line-dash)/2)]`;

// An edge of a measured space: a dashed hairline, in the highlight color.
export const edge = `${hairline} stroke-highlight [stroke-dasharray:calc(var(--line-dash)/2)]`;

// A measure: a hairline in the color of the frame.
export const measure = `${hairline} stroke-frame-ink`;

// The two circles of the mark: the large one in the highlight color, the small one in the
// action color. In a drawing that shows its circles in turn, the circle on show takes a wash.
// Where that drawing stands still, every circle shows as a line alone, the small ones at half
// strength.
export const circleLooks = {
  large: {
    stroke: "stroke-highlight",
    wash: "fill-highlight/quiet",
    turn: "stroke-highlight moving:fill-highlight/quiet still:fill-none",
    dot: "fill-highlight",
    swatch: "bg-highlight",
  },
  small: {
    stroke: "stroke-action",
    wash: "fill-action/quiet",
    turn: "stroke-action moving:fill-action/quiet still:fill-none still:stroke-action/50",
    dot: "fill-action",
    swatch: "bg-action",
  },
} as const;

// A part that shows in its turn: it fades in and out in the loop of the drawing, a turn after
// the part before it. The part names its turn in the variable `--turn`. A pressed toggle in
// the drawing holds the loop where it is. Where the drawing stands still, the part shows.
export const turning =
  "moving:animate-turn moving:[animation-delay:calc(var(--turn)*2000ms)] group-has-data-pressed/drawing:[animation-play-state:paused]";

// Lines that run to the edges of a figure run on past its window, and the figure clips them.
export const reach = 12000;

// The lines of a grid over a window: one path of lines a step apart, through the origin of the
// drawing. With a count, every line that many steps from the origin is left out, for a second
// grid to draw.
export const squares = function squares(view: View, step: number, skip = 0) {
  const lines: string[] = [];
  const first = {
    x: Math.ceil(view.left / step),
    y: Math.ceil(view.top / step),
  };
  const last = {
    x: Math.floor((view.left + view.width) / step),
    y: Math.floor((view.top + view.height) / step),
  };
  for (let index = first.x; index <= last.x; index += 1) {
    if (skip === 0 || index % skip !== 0) {
      lines.push(`M${round(index * step)} ${view.top}v${view.height}`);
    }
  }
  for (let index = first.y; index <= last.y; index += 1) {
    if (skip === 0 || index % skip !== 0) {
      lines.push(`M${view.left} ${round(index * step)}h${view.width}`);
    }
  }
  return lines.join("");
};

type Rule = {
  // The two ends of the measure. It runs level or straight down.
  from: { x: number; y: number };
  to: { x: number; y: number };
  // Half the length of the tick at each end.
  tick: number;
  // The marks along the measure, each as far from its start, with shorter ticks.
  marks?: readonly number[];
};

// A measure: a line with a tick across each end, and shorter ticks along it.
export const ruleOf = function ruleOf({ from, to, tick, marks = [] }: Rule) {
  const isLevel = from.y === to.y;
  const cross = function cross(at: number, half: number) {
    return isLevel
      ? `M${round(from.x + at)} ${round(from.y - half)}v${round(half * 2)}`
      : `M${round(from.x - half)} ${round(from.y + at)}h${round(half * 2)}`;
  };
  const length = isLevel ? to.x - from.x : to.y - from.y;
  return [
    `M${round(from.x)} ${round(from.y)}L${round(to.x)} ${round(to.y)}`,
    cross(0, tick),
    cross(length, tick),
    ...marks.map((mark) => cross(mark, tick / 2)),
  ].join("");
};
