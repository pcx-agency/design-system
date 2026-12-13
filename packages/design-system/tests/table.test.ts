import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { typography } from "../generated/typography.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { buttonClasses } from "../source/components/button-classes.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { tableMeasures as measures } from "../source/components/table-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { strengths } from "../source/strengths.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare, writeOutShared } from "./source-classes.ts";

// The classes of the part, read from its source: a test can't run the component itself.
// The names of the classes of words it shares are written out as the classes they stand for.
const source = writeOutShared(
  readFileSync(
    new URL("../source/components/table.tsx", import.meta.url),
    "utf8",
  ),
);

// The code of the part, with its comments cut away, where a comment may name what is left out.
const uncommented = source.replace(/^\s*\/\/.*$/gm, "");

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The classes of the first string in some code that holds a class, by a word it must contain.
const classesWith = function classesWith(code: string, word: string) {
  const found = [...code.matchAll(/"([^"\n]+)"/g)]
    .map(([, text = ""]) => text)
    .find((text) => text.includes(word));
  assert.ok(found, `a string with ${word}`);
  return found.split(" ");
};

// The pixels a class of the unit of space draws, such as 56 for `h-14`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const names = [
  ["Table", "TableProps"],
  ["TableCaption", "TableCaptionProps"],
  ["TableHeader", "TableHeaderProps"],
  ["TableBody", "TableBodyProps"],
  ["TableFooter", "TableFooterProps"],
  ["TableRow", "TableRowProps"],
  ["TableHeading", "TableHeadingProps"],
  // A name that ends in a long letter takes `PropsFor` before it.
  ["TableCell", "PropsForTableCell"],
] as const;

const cells = classesWith(source, "relative px-3");
const heading = partSource("TableHeading");
const column = classesWith(source, "text-label");
const rowHeading = classesWith(source, "font-semi-bold text-ink");
const sortClasses = classesWith(heading, "group/sort");
const cell = partSource("TableCell");
const dataCell = classesWith(cell, "h-14");
const row = partSource("TableRow");
const rowClasses = classesWith(row, "data-pressable:cursor-pointer");
const wrapper = partSource("Table");
const frame = classesWith(wrapper, "group/table-frame");
const region = classesWith(wrapper, "overflow-x-auto");
const regionFocus = classesWith(source, "has-[>[data-slot=table-container]");
const startFixed = classesWith(source, "[&_tr>:first-child]:sticky");
const startFill = classesWith(source, "[&_tr>:first-child]:before:inset-0");

// The Side bar, whose rows set the two washes of a row of the system.
const sideBar = readFileSync(
  new URL("../source/components/side-bar.tsx", import.meta.url),
  "utf8",
);

test("the table exports its eight pieces with their types, and the measures count them", () => {
  for (const [name, type] of names) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), type);
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
  assert.equal(names.length, measures.parts);
});

test("every piece draws the real element of a table and sets its data-slot", () => {
  const elements = {
    Table: ["table", "table"],
    TableCaption: ["caption", "table-caption"],
    TableHeader: ["thead", "table-header"],
    TableBody: ["tbody", "table-body"],
    TableFooter: ["tfoot", "table-footer"],
    TableRow: ["tr", "table-row"],
    TableHeading: ["th", "table-heading"],
    TableCell: ["td", "table-cell"],
  } as const;
  for (const [name, [element, slot]] of Object.entries(elements)) {
    const part = partSource(name);
    assert.match(part, new RegExp(`<${element}\\b`), name);
    assert.match(part, new RegExp(`data-slot="${slot}"`), name);
  }
  assert.match(wrapper, /data-slot="table-container"/);
  assert.match(wrapper, /data-slot="table-frame"/);
});

test("the region is reached by the keyboard while it scrolls, named by the caption or by a label", () => {
  assert.match(wrapper, /role="region"/);
  assert.match(wrapper, /tabIndex=\{look\.isFitting \? undefined : 0\}/);
  // On the server the table scrolls, so a wide one never widens the page before it is measured.
  assert.match(wrapper, /isFitting: false/);
  assert.match(wrapper, /aria-label=\{label\}/);
  // The region points at the caption only once a caption stands in the table, so a table with
  // neither a caption nor a label never points at nothing.
  assert.match(wrapper, /label === undefined \? captionId : undefined/);
  // The caption tells the table the ID it has, its own `id` or the one the table made, so the
  // region never points at an ID that is not in the page.
  const caption = partSource("TableCaption");
  assert.match(caption, /const id = callerId \?\? name\?\.ownId;/);
  assert.match(caption, /name\?\.setId\(id\);/);
  assert.match(caption, /return \(\) => name\?\.setId\(undefined\);/);
  assert.match(caption, /<caption\s+id=\{id\}/);
  assert.match(source, /useId\(\)/);
});

test("the region scrolls sideways, and its focus outline is the button's, drawn by the frame", () => {
  assert.ok(region.includes("overflow-x-auto"));
  assert.ok(region.includes("outline-none"));
  // The frame draws the outline outside the region, where a fixed column can't cover it, and
  // only for the focus of the region, never for a control inside a cell.
  assert.ok(wrapper.includes("regionFocus"));
  assert.ok(regionFocus.includes("outline-focus"));
  assert.ok(
    regionFocus.includes(
      "has-[>[data-slot=table-container]:focus-visible]:outline-(length:--line-strong)",
    ),
  );
  assert.ok(
    regionFocus.includes(
      "has-[>[data-slot=table-container]:focus-visible]:outline-offset-focus",
    ),
  );
  assert.ok(buttonClasses.focus.includes("focus-visible:outline-offset-focus"));
  assert.ok(frame.includes("rounded-control"));
  // The table is the width of its column, and neither box takes a width of the page.
  assert.ok(classesWith(wrapper, "border-separate").includes("w-full"));
  assert.ok(
    ![...frame, ...region].some((name) => /^w-|^min-w-[^0]/.test(name)),
  );
});

test("the table is as wide as its column, and its words stand 12 pixels in at each end", () => {
  // The frame is the column: it reaches no further at either side.
  assert.ok(!frame.some((name) => /^-?m[xse]-/.test(name)));
  assert.equal(pixelsOf(cells, "px"), measures.side);
  assert.equal(measures.gap, 2 * measures.side);
  // Every cell keeps its room at both sides, the first and the last too, so the fill of a row
  // never touches the words, and nothing of a cell reaches past the lines.
  assert.ok(!cells.some((name) => /^(?:first|last):/.test(name)));
  assert.ok(!cells.some((name) => /^-|:-/.test(name)));
  // A table that fits clips nothing, so no outline of a control in a cell is cut.
  assert.ok(region.includes("data-fits:overflow-visible"));
  assert.match(wrapper, /data-fits=\{look\.isFitting \? "" : undefined\}/);
  // A check box of 20 alone in its column fills a cell as wide as its press on a touch screen,
  // so the press needs no shift and reaches no other cell.
  assert.equal(20 + 2 * measures.side, measures.touch);
  assert.doesNotMatch(uncommented, /startCheck|after:left-0/);
});

test("one rhythm of rows: 56 for one line, 64 for two, and 48 for the headings", () => {
  assert.equal(pixelsOf(dataCell, "h"), measures.row.height);
  assert.equal(pixelsOf(dataCell, "py"), measures.row.padding);
  assert.equal(pixelsOf(rowHeading, "h"), measures.row.height);
  assert.equal(pixelsOf(rowHeading, "py"), measures.row.padding);
  assert.equal(pixelsOf(column, "h"), measures.heading.height);
  assert.equal(pixelsOf(column, "py"), measures.heading.padding);
  // A line of the body style and its room fit the least height, and so does an Avatar of 32.
  const body = typography.styles.find((style) => style.key === "body");
  assert.ok(
    (body?.lineHeightPixels ?? 0) + 2 * measures.row.padding <=
      measures.row.height,
  );
  assert.equal(32 + 2 * measures.row.padding, measures.row.height);
  // Two lines of 20, a name over a role, or an Avatar of 40, make the row of two lines.
  assert.equal(40 + 2 * measures.row.padding, measures.row.double);
  // The sort button fits the row of headings with the room of a heading.
  assert.equal(
    measures.sort.height + 2 * measures.heading.padding,
    measures.heading.height,
  );
  for (const value of [
    measures.row.height,
    measures.row.double,
    measures.heading.height,
    measures.gap,
  ]) {
    assert.equal(value % measures.unit, 0);
  }
});

test("a cell is the body style in the ink, a heading of a row the same at the semi-bold weight", () => {
  assert.ok(dataCell.includes("text-body"));
  assert.ok(dataCell.includes("text-ink"));
  assert.ok(rowHeading.includes("text-body"));
  assert.ok(rowHeading.includes("font-semi-bold"));
  assert.ok(rowHeading.includes("text-ink"));
  assert.ok(classesWith(wrapper, "border-separate").includes("text-body"));
});

test("a heading of a column is the label style in capitals, in the muted ink", () => {
  assert.ok(column.includes("text-label"));
  assert.ok(column.includes("uppercase"));
  assert.ok(column.includes("text-muted-ink"));
  assert.match(heading, /scope === "row" \? forScope\.row : forScope\.col/);
  assert.match(heading, /scope = "col"/);
  assert.match(heading, /scope=\{scope\}/);
});

test("words keep to one line, so a name never breaks and a wide table scrolls", () => {
  assert.ok(cells.includes("whitespace-nowrap"));
  assert.ok(!cells.includes("whitespace-normal"));
});

test("a heading sets aria-sort from `sort`, and `onSort` puts its words in a real button", () => {
  assert.match(heading, /aria-sort=\{order\}/);
  assert.match(source, /sort\?: "ascending" \| "descending" \| "none"/);
  assert.match(source, /onSort\?: \(\) => void/);
  assert.match(heading, /<button\s+type="button"/);
  assert.match(heading, /onClick=\{onSort\}/);
  assert.match(
    heading,
    /sort \?\? \(onSort === undefined \? undefined : "none"\)/,
  );
  assert.doesNotMatch(uncommented, /aria-selected/);
});

test("the mark of a heading that sorts stands after the words: two quiet chevrons, or the blue one of the order", () => {
  assert.match(heading, /data-slot="table-sort-mark"/);
  const chevrons = classesWith(heading, "size-4 shrink-0");
  assert.equal(pixelsOf(chevrons, "size"), measures.sort.icon);
  assert.ok(chevrons.includes("text-muted-ink"));
  for (const order of ["ascending", "descending"]) {
    assert.ok(
      chevrons.includes(
        `group-data-[sort=${order}]/sort:text-electric-blue-ink`,
      ),
    );
  }
  // The words come first and the mark after, in every column: no column turns the order around.
  assert.ok(heading.indexOf("{children}\n          <span") > 0);
  assert.doesNotMatch(source, /flex-row-reverse/);
  // At rest the chevron up stands above the middle and the one down below it; in order only the
  // chevron of that order stands, in the middle.
  const up = classesWith(heading, "-rotate-90");
  const down = classesWith(heading, "translate-y-1 rotate-90");
  const step = measures.sort.offset / measures.unit;
  assert.ok(up.includes(`-translate-y-${step}`));
  assert.ok(up.includes("group-data-[sort=descending]/sort:hidden"));
  assert.ok(up.includes("group-data-[sort=ascending]/sort:translate-y-0"));
  assert.ok(down.includes(`translate-y-${step}`));
  assert.ok(down.includes("group-data-[sort=ascending]/sort:hidden"));
  assert.ok(down.includes("group-data-[sort=descending]/sort:translate-y-0"));
  assert.ok(![...up, ...down].some((name) => name.includes("transition")));
});

test("the sort button is as tall as the small button, with the focus outline and the touch target of the button", () => {
  assert.equal(measures.sort.height, buttonMeasures.heights.small);
  assert.equal(pixelsOf(sortClasses, "h"), measures.sort.height);
  assert.equal(pixelsOf(sortClasses, "gap"), measures.sort.gap);
  assert.ok(heading.includes("buttonClasses.focus"));
  assert.ok(heading.includes("buttonClasses.touch"));
  assert.equal(measures.touch, buttonMeasures.touch);
  // The outline stands inside the button, so the region never clips it.
  assert.ok(sortClasses.includes("focus-visible:outline-offset-focus-in-2"));
  assert.ok(sortClasses.includes("rounded-control"));
  assert.ok(sortClasses.includes("hover:bg-ink/quiet"));
  assert.ok(sortClasses.includes("hover:text-ink"));
});

test("a number is one designed thing: at the end, tabular, set open, in the ink and thick", () => {
  for (const code of [cell, heading]) {
    assert.match(code, /isNumber = false/);
    assert.match(code, /data-number=\{isNumber \? "" : undefined\}/);
  }
  assert.doesNotMatch(uncommented, /\balign\??:|data-align/);
  // The heading of a column of numbers stands at the end too, over them.
  assert.ok(cells.includes("data-number:text-end"));
  assert.ok(cells.includes("text-start"));
  assert.ok(cells.includes("align-middle"));
  // Tabular figures, a little open, as the device of large numbers sets them, in the ink.
  assert.ok(dataCell.includes("data-number:numeral"));
  assert.ok(dataCell.includes("text-ink"));
  const devices = readFileSync(
    new URL("../source/devices.css", import.meta.url),
    "utf8",
  );
  assert.match(
    devices,
    /@utility numeral \{\s*font-variant-numeric: tabular-nums;/,
  );
  // In a row a number is semi-bold, and the sum in the foot is bold, the strongest of its column.
  assert.ok(
    classesWith(partSource("TableBody"), "first-child").includes(
      "[&_td[data-number]]:font-semi-bold",
    ),
  );
  assert.ok(
    classesWith(partSource("TableFooter"), "border-field-line").includes(
      "[&_td]:font-bold",
    ),
  );
});

test("a check box alone in a cell is a block, so the cell sets it on the middle of the row", () => {
  assert.match(wrapper, /loneCheck,/);
  assert.ok(
    classesWith(source, "input:last-child").includes(
      "[&_:is(td,th)>[data-slot=check]:first-child:has(+input:last-child)]:flex",
    ),
  );
  // The cell centers what it holds.
  assert.ok(cells.includes("align-middle"));
});

test("a selected row takes Electric Blue at 10 percent, flat on the row, as the Side bar's current page", () => {
  assert.equal(measures.wash, 10);
  assert.match(row, /isSelected = false/);
  assert.match(row, /data-selected=\{isSelected \? "" : undefined\}/);
  assert.ok(
    rowClasses.includes(
      `data-selected:bg-electric-blue-ink/${keyForShare(measures.wash)}`,
    ),
  );
  assert.ok(
    sideBar.includes(
      `aria-[current=page]:bg-electric-blue-ink/${keyForShare(measures.wash)}`,
    ),
  );
  // The fill is the fill of the row itself. No cell draws a part of it, so it has no round end,
  // no inset and no seam between two cells.
  assert.ok(!cells.some((name) => /before:|after:|bg-|rounded/.test(name)));
  assert.doesNotMatch(uncommented, /data-\[state=selected\]|aria-selected/);
});

test("a row with a press answers the pointer in the ink at 10 percent, and a row without none", () => {
  assert.equal(measures.hover, 10);
  assert.match(
    row,
    /data-pressable=\{props\.onClick === undefined \? undefined : ""\}/,
  );
  assert.ok(rowClasses.includes("data-pressable:cursor-pointer"));
  // Only a row that takes a press, only while it is not selected, and by the `hover` of Tailwind,
  // which holds where a pointer can hover and never sticks after a touch.
  assert.ok(
    rowClasses.includes(
      `data-pressable:not-data-selected:hover:bg-ink/${keyForShare(measures.hover)}`,
    ),
  );
  assert.ok(sideBar.includes(`hover:bg-ink/${keyForShare(measures.hover)}`));
  // No other fill: no stripe and nothing at rest.
  assert.equal(rowClasses.filter((name) => /(?:^|:)bg-/.test(name)).length, 2);
  assert.doesNotMatch(source, /\b(?:odd|even):/);
});

test("lines only, all hairlines of Slate: in full under the head and above the foot, quiet between rows", () => {
  assert.equal(measures.line, 1);
  const header = classesWith(partSource("TableHeader"), "border-field-line");
  assert.deepEqual(header, ["[&>tr>*]:border-b", "[&>tr>*]:border-field-line"]);
  // A hairline stands above every row but the first, so between two rows and under none.
  const body = classesWith(partSource("TableBody"), "first-child");
  assert.ok(body.includes("[&>tr:not(:first-child)>*]:border-t"));
  assert.ok(
    body.includes(
      `[&>tr:not(:first-child)>*]:border-field-line/${keyForShare(measures.quiet)}`,
    ),
  );
  // The lines never move: no state of a row hides one or gives it another color.
  assert.ok(
    !body.some((name) => /border-transparent|hover|selected/.test(name)),
  );
  const footer = classesWith(partSource("TableFooter"), "border-field-line");
  assert.ok(footer.includes("[&>tr>*]:border-t"));
  assert.ok(footer.includes("[&>tr>*]:border-field-line"));
  // No line of the table takes the strong width or the ink of the frame.
  assert.doesNotMatch(uncommented, /border-[tb]-\(length|frame-ink/);
  // The lines belong to the cells, so a fixed cell keeps its own line as the rest scrolls.
  assert.ok(
    classesWith(wrapper, "border-separate").includes("border-spacing-0"),
  );
  assert.ok(!cells.some((name) => /divide-x|border-[lrxse]\b/.test(name)));
});

test("a side that hides more of a wide table shows the strong line, and a fixed first column stays", () => {
  assert.match(
    wrapper,
    /data-hidden-start=\{look\.isStart \? "" : undefined\}/,
  );
  assert.match(wrapper, /data-hidden-end=\{look\.isEnd \? "" : undefined\}/);
  assert.match(wrapper, /new ResizeObserver\(measure\)/);
  assert.match(wrapper, /addEventListener\("scroll", measure/);
  assert.ok(frame.includes("data-hidden-end:after:bg-strong-line"));
  assert.ok(
    classesWith(wrapper, "before:start-0").includes(
      "data-hidden-start:before:bg-strong-line",
    ),
  );
  for (const name of [
    "[&_tr>:first-child]:sticky",
    "[&_tr>:first-child]:start-0",
    "[&_tr>:first-child]:bg-ground",
    "group-data-hidden-start/table-frame:[&_tr>:first-child]:after:bg-strong-line",
  ]) {
    assert.ok(startFixed.includes(name), name);
  }
  assert.match(source, /isStartFixed = false/);
  // A fixed cell stands on the ground, which would cover the fill of its row, so it draws that
  // fill itself, by the rules of the row, and over the hairline above it as the row does.
  assert.match(wrapper, /isStartFixed \? startFill : ""/);
  for (const name of [
    "[&_tr>:first-child]:before:absolute",
    "[&_tr>:first-child]:before:-z-1",
    "[&_tr>:first-child]:before:pointer-events-none",
    "[&_tbody>tr:not(:first-child)>:first-child]:before:-top-px",
    `[&_tr[data-selected]>:first-child]:before:bg-electric-blue-ink/${keyForShare(measures.wash)}`,
    `[@media(hover:hover)]:[&_tr[data-pressable]:not([data-selected]):hover>:first-child]:before:bg-ink/${keyForShare(measures.hover)}`,
  ]) {
    assert.ok(startFill.includes(name), name);
  }
});

test("the caption stands above the table at the start, in the small style in the muted ink", () => {
  const classes = classesWith(partSource("TableCaption"), "caption-top");
  for (const name of [
    "caption-top",
    "text-start",
    "text-small",
    "text-muted-ink",
  ]) {
    assert.ok(classes.includes(name), name);
  }
});

test("the table has no motion, so reduced motion has nothing to stop", () => {
  assert.doesNotMatch(source, /transition|duration-|animate-/);
});

test("the table has no shadow, no ring and no typed color", () => {
  assert.doesNotMatch(source, /\bshadow|\bring-|box-shadow|backdrop|gradient/);
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
});

test("the letters, the marks and the lines are read in both themes, on the ground and on each wash", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const ground = role("ground");
    const selected = mixOnto(
      role("electric-blue-ink"),
      ground,
      measures.wash / 100,
    );
    const hovered = mixOnto(role("ink"), ground, measures.hover / 100);
    const sortHover = mixOnto(
      role("ink"),
      ground,
      strengths.quiet.percent / 100,
    );
    const pairs: [string, number, number][] = [
      ["a cell", contrastRatio(role("ink"), ground), 4.5],
      ["a heading", contrastRatio(role("muted-ink"), ground), 4.5],
      ["a cell of a selected row", contrastRatio(role("ink"), selected), 4.5],
      [
        "a second line in a selected row",
        contrastRatio(role("muted-ink"), selected),
        4.5,
      ],
      ["a cell under the pointer", contrastRatio(role("ink"), hovered), 4.5],
      [
        "a second line under the pointer",
        contrastRatio(role("muted-ink"), hovered),
        4.5,
      ],
      [
        "a heading under the pointer",
        contrastRatio(role("ink"), sortHover),
        4.5,
      ],
      ["the mark at rest", contrastRatio(role("muted-ink"), ground), 3],
      [
        "the mark of the order",
        contrastRatio(role("electric-blue-ink"), ground),
        3,
      ],
      [
        "the line of a side that hides more",
        contrastRatio(role("strong-line"), ground),
        3,
      ],
      ["the line of the head", contrastRatio(role("field-line"), ground), 3],
    ];
    for (const [name, ratio, least] of pairs) {
      assert.ok(ratio >= least, `${theme} ${name}: ${ratio.toFixed(2)}`);
    }
  }
});
