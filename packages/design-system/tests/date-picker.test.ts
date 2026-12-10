import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { buttonMeasures } from "../source/components/button-measures.ts";
import { calendarMeasures } from "../source/components/calendar-measures.ts";
import { datePickerMeasures as measures } from "../source/components/date-picker-measures.ts";
import { layerClasses } from "../source/components/layer.ts";
import { popUpMeasures } from "../source/components/pop-up-measures.ts";

// Written against `react-day-picker` 10.0.2, through the Calendar: the pickers never name the
// package themselves. They lean on its range mode with `resetOnSelect`, where the first press
// starts a range and the second ends it, and on the one day of a month with `tabindex="0"`.

// The pickers, read from their source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/date-picker.tsx", import.meta.url),
  "utf8",
);

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

const frame = source.slice(
  source.indexOf("const PickerFrame ="),
  source.indexOf("// What the calendar of a picker takes"),
);

test("the pickers export two parts with their props, and never name an outside package", () => {
  for (const name of ["DatePicker", "DateRangePicker"]) {
    assert.match(source, new RegExp(`^export const ${name} = function`, "m"));
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"));
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
  assert.doesNotMatch(source, /react-day-picker|date-fns/);
  assert.match(source, /data-slot="date-picker"/);
  assert.match(source, /data-slot="date-range-picker"/);
});

test("the date is written by the browser's own Intl, in the language of the locale", () => {
  assert.equal((source.match(/new Intl\.DateTimeFormat\(/g) ?? []).length, 2);
  assert.match(source, /locale\?\.code \?\? "en-US"/);
  const written = new Intl.DateTimeFormat("en-US", { dateStyle: "long" });
  assert.equal(written.format(new Date(2026, 5, 12)), "June 12, 2026");
  const range = written.formatRange(
    new Date(2026, 5, 15),
    new Date(2026, 5, 26),
  );
  assert.match(range, /^June 15\s–\s26, 2026$/);
  assert.match(source, /never as a `Date`/);
});

test("the trigger is the outline Button in the ink with the calendar mark at its start", () => {
  assert.match(frame, /variant="outline"/);
  assert.match(frame, /color="ink"/);
  assert.match(frame, /size=\{size\}/);
  assert.match(frame, /<IconCalendar data-icon="inline-start" \/>/);
  assert.match(frame, /isEmpty && "text-muted-ink"/);
  for (const name of ["DatePicker", "DateRangePicker"]) {
    assert.match(partSource(name), /placeholder = "Pick a date"/);
    assert.match(partSource(name), /size = "default"/);
  }
  assert.deepEqual(measures.heights, buttonMeasures.heights);
});

test("the panel is the Pop-up's, with no room of its own around the calendar", () => {
  assert.match(frame, /<PopUpContent[\s\S]*className="w-auto p-0"/);
  assert.equal(measures.padding, 0);
  assert.equal(measures.offset, popUpMeasures.offset);
  assert.equal(measures.width.one, calendarMeasures.width);
  assert.equal(measures.width.two, 624);
  // The Pop-up's panel moves with the layer's motion, which stands still with reduced motion.
  assert.equal(measures.motion, popUpMeasures.motion);
  assert.match(layerClasses.motion, /motion-reduce:transition-none/);
});

test("the trigger is named by the label of the field, or by `label`, and the date", () => {
  assert.match(frame, /aria-labelledby=\{\[nameId, valueId\]/);
  assert.match(source, /closest\("\[data-slot=field\]"\)/);
  assert.match(source, /querySelector\("\[data-slot=field-label\]"\)/);
  // The ID of the trigger is the field's own, so the label's `for` is never read.
  const trigger = frame.slice(
    frame.indexOf("<PopUpTrigger"),
    frame.indexOf("<IconCalendar"),
  );
  assert.doesNotMatch(trigger, /\bid=\{/);
  assert.doesNotMatch(source, /htmlFor/);
  assert.match(frame, /ref=\{takeLabel\}/);
  assert.match(frame, /className="sr-only"/);
  assert.match(frame, /<PopUpContent\s+aria-labelledby=\{nameId\}/);
});

test("inside a Field, the trigger is the field's control, which ties its description and error", () => {
  // Base UI's `Field.Control` gives the trigger the `aria-describedby` of the field's
  // description and error, and `aria-invalid` while the field is invalid. Without it the
  // picker borrowed only the label, and a screen reader heard neither line under it.
  assert.match(
    source,
    /^import \{ Field as PrimitiveField \} from "@base-ui\/react\/field";$/m,
  );
  assert.match(
    frame,
    /<PopUpTrigger[\s\S]*render=\{\s*<PrimitiveField\.Control\s+value=\{value\}\s+render=\{\s*<Button/,
  );
  // The picker never writes these itself: the field sets them, and outside a Field none is set.
  const code = source.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /aria-describedby|aria-invalid/);
});

test("the control holds the chosen day as an ISO day, so the Field validates the day it holds", () => {
  // Without a value, Base UI read the value of the button, "", so a `validate` on the Field
  // rejected a chosen day, a Form sent "" for it, and a pick never told the Field it changed.
  assert.match(frame, /<PrimitiveField\.Control\s+value=\{value\}/);
  assert.match(
    partSource("DatePicker"),
    /value=\{chosen \? isoDayOf\(chosen\) : ""\}/,
  );
  assert.match(
    partSource("DateRangePicker"),
    /value=\{from && to \? `\$\{isoDayOf\(from\)\}\/\$\{isoDayOf\(to\)\}` : ""\}/,
  );
  // The day is read in the time zone of the browser, never through the UTC of `toISOString`.
  const code = source.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /toISOString/);
  const helper = source.slice(
    source.indexOf("const isoDayOf ="),
    source.indexOf("// The first day the person reaches"),
  );
  const isoDayOf = new Function(
    "day",
    helper
      .replace(
        /^const isoDayOf = function isoDayOf\(day: Date\): string \{/,
        "",
      )
      .replace(/\};\s*$/, ""),
  ) as (day: Date) => string;
  assert.equal(isoDayOf(new Date(2026, 5, 12)), "2026-06-12");
  assert.equal(isoDayOf(new Date(2026, 0, 1, 0, 30)), "2026-01-01");
  assert.equal(isoDayOf(new Date(2026, 11, 31, 23, 30)), "2026-12-31");
});

test("one day closes the picker, and a range closes once its second end is chosen", () => {
  const single = partSource("DatePicker");
  assert.match(single, /mode="single"/);
  assert.match(single, /choose\(day\);\s+setOpen\(false\);/);
  const range = partSource("DateRangePicker");
  assert.match(range, /mode="range"/);
  assert.match(range, /resetOnSelect/);
  assert.match(
    range,
    /if \(from && !to && range\?\.to\) \{\s+setOpen\(false\);/,
  );
});

test("the focus opens on the day the package marks, and Base UI returns it to the trigger", () => {
  assert.match(source, /'\[role="gridcell"\] > button\[tabindex="0"\]'/);
  assert.match(frame, /initialFocus=\{\(\) => focusTargetOf\(calendarId\)\}/);
  assert.doesNotMatch(source, /finalFocus/);
});

test("a range shows two months from the tablet width of the theme, and one below it", () => {
  const theme = readFileSync(
    new URL("../generated/theme.css", import.meta.url),
    "utf8",
  );
  const tablet = /--breakpoint-tablet: (\d+)px;/.exec(theme)?.[1];
  assert.equal(Number(tablet), measures.tablet);
  assert.ok(source.includes(`"(min-width: ${measures.tablet}px)"`));
  assert.match(
    partSource("DateRangePicker"),
    /numberOfMonths=\{isWide \? 2 : 1\}/,
  );
  // The server and the first draw take one month, and read no window while the module loads.
  assert.match(
    source,
    /const isServerWide = function isServerWide\(\): boolean \{\n\s+return false;/,
  );
  const head = source
    .slice(0, source.indexOf("const subscribeToWidth"))
    .replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(head, /window|document/);
});
