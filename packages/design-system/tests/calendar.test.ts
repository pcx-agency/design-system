import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { calendarMeasures as measures } from "../source/components/calendar-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// Written against `react-day-picker` 10.0.2, the version the package pins. The calendar leans on
// what that version draws: a table of days, a cell with `data-today`, `data-disabled` and
// `data-outside`, a button in each cell that the package focuses itself, and a `Nav` and a `Day`
// that a caller can swap. A new version is read again before the pin moves.
const packageVersion = "10.0.2";

// The classes of the calendar, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/calendar.tsx", import.meta.url),
  "utf8",
);

// The text of one constant of the source, up to the next blank line.
const constantOf = function constantOf(name: string) {
  const start = source.search(new RegExp(`const ${name}\\b`));
  assert.notEqual(start, -1, name);
  const end = source.indexOf("\n\n", start);
  return source.slice(start, end === -1 ? undefined : end);
};

const day = constantOf("classesForDay");
const dayButton = constantOf("classesForDayButton");
const pieces = constantOf("ownClasses");
const root = constantOf("classesForRoot");

// The pixels a class of the unit of space draws, such as 16 for `p-4`.
const pixelsOf = function pixelsOf(text: string, prefix: string) {
  const found = new RegExp(`(?:^|[\\s"])${prefix}-([\\d.]+)(?=[\\s"]|$)`).exec(
    text,
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found[1]) * measures.unit;
};

test("the package is the pinned version, and only the calendar names it", () => {
  const installed = JSON.parse(
    readFileSync(
      new URL("../node_modules/react-day-picker/package.json", import.meta.url),
      "utf8",
    ),
  ) as { version: string };
  assert.equal(installed.version, packageVersion);
  const folder = new URL("../source/components/", import.meta.url);
  const naming = readdirSync(folder).filter((name) =>
    readFileSync(new URL(name, folder), "utf8").includes('"react-day-picker"'),
  );
  assert.deepEqual(naming, ["calendar.tsx"]);
  assert.doesNotMatch(source, /react-day-picker\/(?:style|src)/);
  assert.doesNotMatch(source, /\.css["']/);
});

test("the calendar exports one part, and the types a page needs under our names", () => {
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
  assert.match(source, /^export const Calendar = function Calendar\(/m);
  for (const name of [
    "CalendarProps",
    "CalendarRange",
    "CalendarLocale",
    "CalendarMatcher",
  ]) {
    assert.match(source, new RegExp(`^export type ${name}\\b`, "m"), name);
  }
  assert.match(source, /data-slot="calendar"/);
  assert.match(source, /data-slot="calendar-day"/);
  assert.match(source, /data-slot="calendar-nav"/);
});

test("a day is a cell of 40 pixels, and seven of them with the room around fit a phone", () => {
  assert.equal(pixelsOf(day, "size"), measures.day);
  assert.equal(measures.day, buttonMeasures.heights.default);
  assert.equal(pixelsOf(root, "p"), measures.padding);
  assert.equal(
    measures.week * measures.day + 2 * measures.padding,
    measures.width,
  );
  assert.ok(measures.width <= 360 - 2 * measures.padding);
  assert.ok(root.includes("w-fit"));
});

test("a day is a tile of 36 pixels, so 4 pixels stand between two days, and it takes a press in its whole cell", () => {
  assert.equal(pixelsOf(dayButton, "size"), measures.tile);
  assert.equal(measures.day - measures.tile, measures.between);
  // The tile stands in the middle of its cell, and the cells stand edge on edge.
  assert.match(dayButton, /\bmx-auto\b/);
  assert.match(pieces, /month_grid: "border-collapse"/);
  assert.match(day, /\bp-0\b/);
  // The unseen box of the button reaches half the room past the tile, on each side.
  assert.match(dayButton, /\bbefore:absolute before:-inset-0\.5\b/);
  assert.equal(0.5 * measures.unit, measures.between / 2);
  assert.doesNotMatch(dayButton, /pointer-coarse|buttonClasses\.touch/);
  assert.doesNotMatch(day, /pointer-coarse|buttonClasses\.touch/);
});

test("the caption, the heads of the days and the room between them hold the measures", () => {
  assert.match(pieces, /month_caption: "flex h-10 items-center"/);
  assert.equal(measures.caption, 40);
  assert.match(pieces, /caption_label: "text-sub-heading font-bold text-ink"/);
  assert.match(pieces, /weekday: "h-8 w-10 p-0 text-small text-muted-ink"/);
  assert.equal(measures.heads, 32);
  assert.match(pieces, /month: "flex flex-col gap-2"/);
  assert.equal(measures.gap, 2 * measures.unit);
  assert.match(pieces, /gap-x-8/);
  assert.equal(measures.months, 8 * measures.unit);
  assert.match(source, /\n\s+fixedWeeks\n/);
  assert.equal(measures.weeks, 6);
});

test("a day is the small style with tabular figures in the ink, and a day of another month is muted", () => {
  for (const name of ["text-small", "text-ink", "tabular-nums"]) {
    assert.ok(dayButton.includes(name), name);
  }
  assert.match(dayButton, /group-data-\[look=outside\]\/day:text-muted-ink/);
  assert.match(source, /showOutsideDays = true/);
});

test("today is a line of 2 pixels in Electric Blue under the number, at the semi-bold weight, never a fill", () => {
  assert.match(dayButton, /group-data-today\/day:font-semi-bold/);
  assert.match(dayButton, /group-data-today\/day:after:block/);
  assert.match(dayButton, /after:h-0\.5/);
  assert.equal(measures.today.line, 2);
  assert.match(dayButton, /after:rounded-pill/);
  assert.match(dayButton, /after:inset-x-2\.5/);
  assert.equal(measures.today.length, measures.tile - 2 * 2.5 * measures.unit);
  assert.match(dayButton, /after:bottom-1\.5/);
  assert.equal(measures.today.lift, 1.5 * measures.unit);
  assert.match(dayButton, /\[--day-mark:var\(--role-electric-blue-ink\)\]/);
  assert.doesNotMatch(dayButton, /data-today\/day:bg-/);
  assert.doesNotMatch(day, /data-today/);
});

test("the bar of a week ends in the corner of a control, never in a square cut", () => {
  // The whole corner class carries the continuous shape, so each end takes it and gives up
  // its inner side. A class for one side would draw a plain round corner.
  const ends = [
    "data-[look=between]:first:before:rounded-control",
    "data-[look=between]:first:before:rounded-e-none",
    "data-[look=between]:last:before:rounded-control",
    "data-[look=between]:last:before:rounded-s-none",
    // Beside a day the month hides, the bar ends too.
    "data-[look=between]:has-[+[data-hidden]]:before:rounded-control",
    "data-[look=between]:has-[+[data-hidden]]:before:rounded-s-none",
    "[[data-hidden]+&]:data-[look=between]:before:rounded-control",
    "[[data-hidden]+&]:data-[look=between]:before:rounded-e-none",
  ];
  const names: string[] = day.match(/[^\s"',]+/g) ?? [];
  for (const name of ends) {
    assert.ok(names.includes(name), name);
  }
  assert.ok(!names.some((name) => /rounded-[se]-control/.test(name)));
  // An end of the range beside a hidden day has no bar beside it, as at the edge of a week.
  assert.ok(
    names.includes("data-[edge=start]:has-[+[data-hidden]]:before:hidden"),
  );
  assert.ok(names.includes("[[data-hidden]+&]:data-[edge=end]:before:hidden"));
});

test("a chosen day is filled in Electric Blue with the corner of a control, and a range reads as one bar", () => {
  assert.match(dayButton, /\brounded-control\b/);
  assert.match(
    dayButton,
    /group-data-\[look=chosen\]\/day:bg-electric-blue-fill /,
  );
  assert.match(
    dayButton,
    /group-data-\[look=chosen\]\/day:text-electric-blue-fill-ink/,
  );
  // The days between the ends take the wash behind their tile: as wide as the cell, as tall
  // as the tile, so a week of them is one bar.
  assert.match(day, /data-\[look=between\]:before:bg-ink\/quiet/);
  assert.match(day, /data-\[look=between\]:before:inset-x-0/);
  assert.match(day, /data-\[look=between\]:before:inset-y-0\.5/);
  assert.match(day, /data-edge:before:inset-y-0\.5/);
  // An end at the edge of its week has no bar beside it.
  assert.match(day, /data-\[edge=start\]:last:before:hidden/);
  assert.match(day, /data-\[edge=end\]:first:before:hidden/);
  assert.doesNotMatch(day, /data-\[look=between\]:bg-/);
  // The cell itself has no corner, and a day in the middle of a week has none on its wash.
  const names: string[] = day.match(/[^\s"',]+/g) ?? [];
  assert.ok(!names.some((name) => name.startsWith("rounded")));
  assert.ok(
    !names.some((name) =>
      name.startsWith("data-[look=between]:before:rounded"),
    ),
  );
  assert.match(day, /data-\[edge=start\]:before:end-0/);
  assert.match(day, /data-\[edge=end\]:before:start-0/);
  assert.match(day, /data-edge:before:w-1\/2/);
  assert.equal(measures.wash, 10);
  // Each day has one look, so no two looks fight over a class.
  assert.match(source, /return "between";/);
  assert.match(source, /return "chosen";/);
  assert.match(source, /day\.outside \? "outside" : "rest"/);
});

test("a disabled day takes the button's disabled look and no pointer", () => {
  assert.match(day, /buttonClasses\.disabled/);
  assert.match(
    source,
    /import \{ buttonClasses \} from "\.\/button-classes\.ts";/,
  );
});

test("the focus outline is the button's, inside the day, and a ring inside a chosen day", () => {
  assert.match(dayButton, /buttonClasses\.focus/);
  assert.match(dayButton, /focus-visible:outline-offset-focus-in-2/);
  assert.equal(measures.focus.inside, 2);
  assert.match(
    dayButton,
    /group-data-\[look=chosen\]\/day:focus-visible:outline-offset-focus-in-4/,
  );
  assert.equal(measures.focus.chosen, 4);
  assert.match(
    dayButton,
    /group-data-\[look=chosen\]\/day:outline-electric-blue-fill-ink/,
  );
});

test("the package moves the focus itself: the part adds no effect of its own", () => {
  assert.doesNotMatch(source, /useEffect|\.focus\(/);
  // A component of its own for the day buttons, not the words of their names.
  assert.doesNotMatch(source, /\bDayButton:/);
});

test("a day is named with its number as the button shows it, so the name holds what is seen", () => {
  assert.match(
    source,
    /labelDayButton: \(date, modifiers, options, dates\) =>/,
  );
  assert.match(source, /"EEEE, MMMM d, yyyy"/);
  assert.doesNotMatch(source, /"PPPP"/);
});

test("the buttons for the months are the ghost Button in the ink, 40 pixels, with our words", () => {
  const nav = source.slice(
    source.indexOf("const CalendarNav ="),
    source.indexOf("const labelsInEnglish"),
  );
  assert.equal((nav.match(/variant="ghost"/g) ?? []).length, 2);
  assert.equal((nav.match(/color="ink"/g) ?? []).length, 2);
  assert.equal((nav.match(/size="icon"/g) ?? []).length, 2);
  assert.match(nav, /<IconChevron className="rotate-180" \/>/);
  assert.match(nav, /focusableWhenDisabled/);
  assert.doesNotMatch(nav, /<nav\b/);
  assert.match(source, /labelPrevious: \(\) => "Previous month"/);
  assert.match(source, /labelNext: \(\) => "Next month"/);
  assert.match(pieces, /nav: "absolute end-0 top-0 flex items-center gap-1"/);
});

test("the caption with lists is left out, so no half look of a native select stands", () => {
  assert.match(source, /captionLayout\?: "label";/);
  assert.doesNotMatch(source, /Dropdown/);
});

test("a day changes color in the time of the button, and not at all with reduced motion", () => {
  assert.match(dayButton, new RegExp(`${layout.durations.motion.utility}\\b`));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.equal(measures.motion, buttonMeasures.motion);
  assert.match(dayButton, /motion-reduce:transition-none/);
  assert.match(source, /transition-colors/);
});

test("the numbers, the heads, the line of today and the focus can be found in each theme", () => {
  assert.ok(themes.length > 0);
  const share = measures.wash / 100;
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const ground = role("ground");
    const ink = role("ink");
    const wash = mixOnto(ink, ground, share);
    // A day at rest, between the ends of a range, and under the pointer there.
    assert.ok(contrastRatio(ink, ground) >= 4.5, `${theme} day`);
    assert.ok(contrastRatio(ink, wash) >= 4.5, `${theme} day between`);
    assert.ok(
      contrastRatio(ink, mixOnto(ink, wash, share)) >= 4.5,
      `${theme} day between, under the pointer`,
    );
    // A day of another month, and a head of a day.
    assert.ok(
      contrastRatio(role("muted-ink"), ground) >= 4.5,
      `${theme} muted`,
    );
    assert.ok(
      contrastRatio(role("muted-ink"), wash) >= 4.5,
      `${theme} muted under the pointer`,
    );
    // A chosen day, at rest and under the pointer.
    for (const fill of ["electric-blue-fill", "electric-blue-fill-strong"]) {
      assert.ok(
        contrastRatio(role("electric-blue-fill-ink"), role(fill)) >= 4.5,
        `${theme} chosen day on ${fill}`,
      );
    }
    // The line of today, a mark: on the ground, on the wash and on a chosen day.
    const mark = role("electric-blue-ink");
    assert.ok(contrastRatio(mark, ground) >= 3, `${theme} today`);
    assert.ok(contrastRatio(mark, wash) >= 3, `${theme} today in a range`);
    assert.ok(
      contrastRatio(
        role("electric-blue-fill-ink"),
        role("electric-blue-fill"),
      ) >= 3,
      `${theme} today chosen`,
    );
    // The focus outline on the ground, and its ring inside a chosen day.
    assert.ok(contrastRatio(role("focus"), ground) >= 3, `${theme} focus`);
    assert.ok(
      contrastRatio(role("focus"), wash) >= 3,
      `${theme} focus in a range`,
    );
  }
});
