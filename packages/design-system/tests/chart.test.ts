import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio } from "../source/color-math.ts";
import { chartMeasures as measures } from "../source/components/chart-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare } from "./source-classes.ts";

// Written against Recharts 3.8.0, with `react-is` 19.3.1 beside it. Recharts has its own names
// for its elements and draws its own attributes, which the table of `parts.test.ts` can't see:
// this test holds what the chart passes to it. The classes and the props are read from the
// source, because a test can't run the component itself.
const read = function read(path: string) {
  return readFileSync(new URL(path, import.meta.url), "utf8");
};
const source = read("../source/components/chart.tsx");
const recharts = JSON.parse(read("../node_modules/recharts/package.json")) as {
  version: string;
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The source of an inner piece, from its name to the next definition at the edge of a line.
const pieceSource = function pieceSource(name: string) {
  const start = source.indexOf(`const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.slice(start + 1).search(/\n(?:const|export|type) /);
  return source.slice(start, next === -1 ? undefined : start + 1 + next);
};

// The classes of the box.
const box = (
  /data-slot="chart"\s+className=\{classNames\(\s*"([^"]+)"/.exec(
    source,
  )?.[1] ?? ""
).split(" ");

const colorKeys = [
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
  "ink",
  "dark-ink",
  "light-ink",
];

// The role each color draws with, as the source names it.
const [, colorBlock = ""] = /const colorRoles = \{([^}]+)\}/.exec(source) ?? [];
const roles = new Map(
  [...colorBlock.matchAll(/"?([a-z-]+)"?: "var\(--role-([a-z-]+)\)"/g)].map(
    ([, key = "", role = ""]) => [key, role],
  ),
);

test("the test was written against the installed Recharts", () => {
  assert.equal(recharts.version, "3.8.0");
});

test("the chart takes the seven colors of the parts, each as a role of the theme", () => {
  assert.deepEqual([...roles.keys()], colorKeys);
  assert.match(source, /color: keyof typeof colorRoles;/);
});

// The field each fixed ink is made for is the other fixed ink, as in every part.
const fields: Record<string, string> = {
  "dark-ink": "light-ink",
  "light-ink": "dark-ink",
};

test("every color reaches three to one as a mark on the ground it stands on, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    for (const [key, name] of roles) {
      const ground = role(fields[key] ?? "ground");
      const ratio = contrastRatio(role(name), ground);
      assert.ok(
        ratio >= measures.contrast,
        `${theme} ${key}: ${ratio.toFixed(2)}`,
      );
    }
  }
});

test("the grid and the ticks are found on the ground, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const ground = role("ground");
    assert.ok(contrastRatio(role("field-line"), ground) >= 3, theme);
    assert.ok(contrastRatio(role("muted-ink"), ground) >= 4.5, theme);
  }
});

test("the box sets one variable for each series with a React style, and writes no style sheet", () => {
  assert.match(source, /`--color-\$\{key\}`,\s*colorRoles\[entry\.color\]/);
  assert.match(
    source,
    /style=\{\{ \.\.\.colors, \.\.\.style \} as CSSProperties\}/,
  );
  assert.match(source, /return `var\(--color-\$\{key\}\)`;/);
  assert.doesNotMatch(source, /dangerouslySetInnerHTML|<style\b|\btheme: \{/);
});

test("the box is sixteen by nine by default, and as wide as its parent", () => {
  assert.equal(measures.ratio.width / measures.ratio.height, 16 / 9);
  // `aspect-video` is sixteen by nine in Tailwind.
  assert.ok(box.includes("aspect-video"));
  assert.ok(box.includes("w-full"));
  assert.match(
    source,
    new RegExp(
      `const sizeAtFirst = \\{ width: ${measures.first.width}, height: ${measures.first.height} \\};`,
    ),
  );
  assert.equal(
    measures.first.width / measures.first.height,
    measures.ratio.width / measures.ratio.height,
  );
  assert.match(source, /<ResponsiveContainer initialDimension=\{firstSize\}>/);
});

test("the box needs a label and takes a summary, which describes the drawing", () => {
  assert.match(source, /\n {2}label: string;/);
  assert.match(source, /\n {2}summary\?: string;/);
  assert.match(source, /<p id=\{summaryId\} className="sr-only">/);
  const drawing = pieceSource("useDrawing");
  assert.match(drawing, /"aria-label": label,/);
  assert.match(drawing, /"aria-describedby": summaryId,/);
  for (const name of ["BarChart", "LineChart", "AreaChart"]) {
    assert.match(partSource(name), /\{\.\.\.useDrawing\(\)\}/, name);
  }
});

test("the drawing shows the focus outline of the button, and none of its own", () => {
  for (const name of [
    "outline-focus",
    "has-focus-visible:outline-(length:--line-strong)",
    "has-focus-visible:outline-offset-focus",
    "[&_.recharts-surface]:outline-hidden",
  ]) {
    assert.ok(box.includes(name), name);
  }
});

test("no series animates: every series turns it off after the props of the caller", () => {
  assert.match(
    source,
    /const still = \{ isAnimationActive: false \} as const;/,
  );
  for (const name of ["Bar", "Line", "Area"]) {
    const part = partSource(name);
    assert.match(part, /\{\.\.\.props\}\s*\{\.\.\.still\}\s*\/>/, name);
    // A caller can't turn it on, because the props leave it out.
    assert.match(
      source,
      new RegExp(
        `export type ${name}Props = Omit<[^>]+>,\\s*"dataKey" \\| "isAnimationActive"`,
      ),
      name,
    );
  }
  // The hint doesn't glide from place to place, with reduced motion or without.
  assert.match(partSource("ChartHint"), /isAnimationActive=\{false\}\s*\/>/);
});

test("a bar is a flat field in its color, with square corners", () => {
  const bar = partSource("Bar");
  assert.match(bar, /fill=\{colorOf\(dataKey\)\}/);
  assert.match(bar, /radius=\{0\}/);
});

test("a line is 2 pixels with round ends, its points are rings, and a dashed line has even dashes", () => {
  const line = pieceSource("useLine");
  assert.match(line, new RegExp(`strokeWidth: ${measures.line},`));
  assert.match(line, /strokeLinecap: "round",/);
  // A ring: its middle is the point less the line, halved.
  const radius = (measures.point - measures.line) / 2;
  assert.match(
    line,
    new RegExp(
      `const point = \\{\\s*r: ${radius},\\s*strokeWidth: ${measures.line},\\s*stroke: color,\\s*strokeDasharray: "none",?\\s*\\}`,
    ),
  );
  assert.match(line, /dot: \{ \.\.\.point, fill: "var\(--role-ground\)" \}/);
  assert.match(line, /activeDot: \{ \.\.\.point, fill: color \}/);
  // The round ends add half the line at each end of a dash, so the dash is drawn shorter and
  // the room longer, by the line.
  const on = measures.dash - measures.line;
  const off = measures.dash + measures.line;
  assert.match(line, new RegExp(`isDashed === true \\? "${on} ${off}"`));
});

test("an area is its line with the wash of its color under it", () => {
  const area = partSource("Area");
  assert.match(area, /\{\.\.\.useLine\(dataKey\)\}/);
  assert.match(area, /fill=\{colorOf\(dataKey\)\}/);
  assert.match(
    area,
    new RegExp(
      `fillOpacity=\\{strengths\\.${keyForShare(measures.wash)}\\.percent / 100\\}`,
    ),
  );
  assert.doesNotMatch(source, /linearGradient|Gradient/);
});

test("the grid is dashed hairlines in the quiet line, across only", () => {
  const grid = partSource("CartesianGrid");
  assert.match(grid, /vertical=\{false\}/);
  assert.match(grid, /stroke="var\(--role-field-line\)"/);
  assert.match(grid, /strokeWidth=\{1\}/);
  assert.match(
    grid,
    new RegExp(`strokeDasharray="${measures.grid} ${measures.grid}"`),
  );
});

test("the ticks are in the muted ink, in the small style with even figures, with no lines", () => {
  for (const name of ["XAxis", "YAxis"]) {
    const axis = partSource(name);
    assert.match(axis, /axisLine=\{false\}/, name);
    assert.match(axis, /tickLine=\{false\}/, name);
    assert.match(axis, new RegExp(`tickMargin=\\{${measures.tick}\\}`), name);
    assert.match(axis, /stroke="var\(--role-muted-ink\)"/, name);
  }
  assert.match(partSource("YAxis"), new RegExp(`width=\\{${measures.axis}\\}`));
  for (const name of ["text-small", "tabular-nums"]) {
    assert.ok(box.includes(name), name);
  }
  assert.match(
    source,
    new RegExp(
      `const margin = \\{ top: ${measures.margin}, right: ${measures.margin}, bottom: 0, left: 0 \\};`,
    ),
  );
});

test("the hint is the panel of the Menu, with the values in the code font at the end", () => {
  const hint = pieceSource("ContentForHint");
  assert.match(hint, /layerClasses\.panel/);
  assert.match(hint, new RegExp(`min-w-${measures.hint / measures.unit} `));
  assert.match(hint, /text-small text-ink/);
  assert.match(hint, /ms-auto ps-4 font-mono text-code tabular-nums/);
  assert.doesNotMatch(hint, /shadow/);
});

test("the hint is a polite status, which stands while the hint is hidden", () => {
  const hint = pieceSource("ContentForHint");
  assert.match(hint, /role="status"\s+aria-live="polite"/);
  // The element is drawn in every case; only what it holds waits for a value.
  assert.match(hint, /return \(\s*<div/);
});

test("the hint and the legend have their content built in, after the props of the caller", () => {
  assert.match(
    partSource("ChartHint"),
    /\{\.\.\.props\}\s*content=\{<ContentForHint data-slot="chart-hint" \/>\}/,
  );
  assert.match(
    partSource("ChartLegend"),
    /\{\.\.\.props\}\s*content=\{<ContentForLegend data-slot="chart-legend" \/>\}/,
  );
  assert.match(source, /export type ChartHintProps = Omit<[^>]+>,\s*"content"/);
  assert.match(
    source,
    /export type PropsForChartLegend = Omit<[^>]+>,\s*"content"/,
  );
});

test("the hint applies the formatters of the caller as Recharts does, the one of an entry first", () => {
  const hint = pieceSource("ContentForHint");
  assert.match(hint, /labelFormatter\(label, payload\)/);
  assert.match(hint, /const format = item\.formatter \?\? formatter;/);
  assert.match(
    hint,
    /format\?\.\(\s*item\.value,\s*item\.name,\s*item,\s*index,\s*payload,?\s*\)/,
  );
  // A pair is the value and the name, and a formatter that gives nothing leaves the entry out.
  assert.match(hint, /Array\.isArray\(formatted\)/);
  assert.match(hint, /formatted === null \|\| formatted === undefined/);
});

test("the legend takes no handler, as its entries are no buttons", () => {
  assert.match(
    source,
    /export type PropsForChartLegend = Omit<[^>]+>,\s*"content" \| `on\$\{string\}`/,
  );
  assert.doesNotMatch(pieceSource("ContentForLegend"), /on[A-Z]\w*=/);
});

test("the legend is a row of names, each after a square of 8 pixels in its color", () => {
  const legend = pieceSource("ContentForLegend");
  assert.match(legend, /flex flex-wrap items-center/);
  assert.match(legend, new RegExp(`pb-${measures.legend / measures.unit} `));
  assert.match(legend, /<Mark dataKey=\{key\} \/>/);
  const mark = pieceSource("Mark");
  assert.match(
    mark,
    new RegExp(`"size-${measures.mark / measures.unit} shrink-0"`),
  );
  assert.match(mark, /style=\{\{ color: colorOf\(dataKey\) \}\}/);
  // A dashed series has an open square, in the line of the chart, so color is never alone.
  assert.match(
    mark,
    new RegExp(
      `isDashed \\? "border-${measures.line} border-current" : "bg-current"`,
    ),
  );
  assert.match(mark, /aria-hidden="true"/);
});

test("the cursor of a bar chart is a flat field, and of a line a hairline in the quiet line", () => {
  assert.ok(
    box.includes("[&_.recharts-rectangle.recharts-tooltip-cursor]:fill-well"),
  );
  assert.ok(
    box.includes("[&_.recharts-rectangle.recharts-tooltip-cursor]:stroke-none"),
  );
  assert.match(
    partSource("ChartHint"),
    /cursor=\{\{ strokeWidth: 1, stroke: "var\(--role-field-line\)" \}\}/,
  );
});

test("the package is named in this file only, and its style sheet is never imported", () => {
  assert.match(source, /from "recharts";/);
  assert.doesNotMatch(source, /recharts\/[\w/-]*\.css/);
});

test("the measures count the exported parts", () => {
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});
