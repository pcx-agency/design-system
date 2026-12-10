import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio } from "../source/color-math.ts";
import { measuresForField as measures } from "../source/components/field-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { classesOf, constantOf } from "./source-classes.ts";

// The classes of the field, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/field.tsx", import.meta.url),
  "utf8",
);

const { unit } = measures;

// The source of one part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`const ${name} = function`);
  assert.notEqual(start, -1, name);
  const ends = ["\nexport ", "\nconst ", "\ntype "]
    .map((end) => source.indexOf(end, start + 1))
    .filter((index) => index !== -1);
  return source.slice(start, Math.min(...ends, source.length));
};

// The classes of one entry of the layouts, such as the root of "inline".
const layoutClasses = function layoutClasses(layout: string, key: string) {
  const start = source.indexOf(`"${layout}": {`);
  assert.notEqual(start, -1, layout);
  const block = source.slice(start, source.indexOf("},", start));
  const [, classes = ""] =
    new RegExp(`\\b${key}:\\s*\\n?\\s*"([^"]*)"`).exec(block) ?? [];
  return classes.split(" ");
};

// The classes of a named constant.
const constantClasses = function constantClasses(name: string) {
  return constantOf(source, name).split(" ");
};

// The pixels of the one class with this prefix, such as 8 for `gap-2`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * unit;
};

test("every measure the pages read is the class that draws it", () => {
  const fieldset = partSource("Fieldset");
  const fieldsetClasses = [...fieldset.matchAll(/className="([^"]+)"/g)].map(
    ([, classes = ""]) => classes.split(" "),
  );
  // The body of a fieldset, in each of its three layouts.
  const [, rowBody = "", columnBody = "", fieldsBody = ""] =
    /\? "([^"]+)"\s*: "([^"]+)"\s*: "([^"]+)";/.exec(fieldset) ?? [];
  const body = fieldsBody.split(" ");
  const head = fieldsetClasses.find((classes) => classes.includes("gap-1"));
  assert.ok(head, "the fieldset has a head");
  const [, root = ""] =
    /classNames\(\s*"(flex min-w-0 flex-col [^"]+)",\s*className,?\s*\)/.exec(
      fieldset,
    ) ?? [];
  const classesForMark = /<Mark className="([^"]+)"/.exec(source)?.[1] ?? "";

  assert.equal(
    pixelsOf(layoutClasses("stacked", "root"), "gap"),
    measures.gaps.stacked,
  );
  for (const layout of ["inline", "inline-end"]) {
    const classes = layoutClasses(layout, "root");
    assert.equal(pixelsOf(classes, "gap-x"), measures.gaps.inline);
    assert.equal(pixelsOf(classes, "gap-y"), measures.gaps.beside);
  }
  assert.equal(pixelsOf(body, "gap"), measures.gaps.fieldset);
  assert.ok(body.includes("has-[>[data-slot=choice]]:gap-3"));
  assert.equal(pixelsOf(columnBody.split(" "), "gap"), measures.gaps.choice);
  const row = rowBody.split(" ");
  assert.ok(row.includes("flex-row") && row.includes("flex-wrap"), rowBody);
  assert.equal(pixelsOf(row, "gap-x"), measures.gaps.choiceRow);
  assert.equal(pixelsOf(row, "gap-y"), measures.gaps.choiceWrap);
  assert.equal(pixelsOf(head, "gap"), measures.gaps.legend);
  assert.equal(pixelsOf(root.split(" "), "gap"), measures.gaps.head);
  assert.equal(pixelsOf(classesForMark.split(" "), "size"), measures.mark);
  assert.equal(
    pixelsOf(constantClasses("messageClasses"), "gap"),
    measures.gaps.mark,
  );
});

test("the measures of the brief", () => {
  assert.deepEqual(measures, {
    unit: 4,
    gaps: {
      stacked: 8,
      inline: 12,
      beside: 4,
      fieldset: 24,
      choice: 12,
      choiceRow: 24,
      choiceWrap: 12,
      legend: 4,
      head: 16,
      mark: 6,
    },
    mark: 16,
    parts: 4,
  });
});

test("the layout of a group of choices is read from the props of the group, never from its classes", () => {
  const fieldset = partSource("Fieldset");
  assert.match(fieldset, /group\.props\.orientation/);
  assert.match(fieldset, /orientation === "horizontal"/);
  // A group keeps its own slot: the fieldset names only a fieldset of its own.
  assert.match(fieldset, /\(group \? \{\} : \{ "data-slot": "fieldset" \}\)/);
});

test("the label takes the classes of a label, and the description and the message are small", () => {
  for (const part of ["Field", "Choice"]) {
    assert.match(partSource(part), /classNames\(\s*classesForLabel,/);
  }
  const description = constantClasses("descriptionClasses");
  assert.ok(description.includes("text-small"));
  assert.ok(description.includes("text-muted-ink"));
  assert.ok(constantClasses("messageClasses").includes("text-small"));
});

// The fault this names: a description from outside was spread after the fieldset's own, so it
// took its place, and a screen reader no longer read the fieldset's description with the group.
test("a description from outside joins the description of a fieldset, and never takes its place", () => {
  const fieldset = partSource("Fieldset");
  assert.match(fieldset, /"aria-describedby": fromOutside,\s*\.\.\.props/);
  assert.match(
    fieldset,
    /\[description \? descriptionId : undefined, fromOutside\]\s*\.filter\(Boolean\)\s*\.join\(" "\)/,
  );
  assert.match(
    fieldset,
    /aria-describedby=\{described === "" \? undefined : described\}/,
  );
});

test("the legend is a sub-heading in the ink, and its description is small and muted", () => {
  const fieldset = partSource("Fieldset");
  const legend = classesOf(
    /FieldsetPrimitive\.Legend[^>]*?className=\{classNames\(([^)]+)\)\}/.exec(
      fieldset,
    )?.[1] ?? "",
  );
  assert.ok(legend.split(" ").includes("text-sub-heading"));
  assert.ok(legend.split(" ").includes("text-ink"));
  const [, description = ""] =
    /data-slot="fieldset-description"\s*className="([^"]+)"/.exec(fieldset) ??
    [];
  assert.ok(description.split(" ").includes("text-small"));
  assert.ok(description.split(" ").includes("text-muted-ink"));
});

test("an inline control stands in a box one line of the label high", () => {
  for (const layout of ["inline", "inline-end"]) {
    const control = layoutClasses(layout, "control");
    assert.ok(control.includes("h-(--text-small--line-height)"), layout);
    assert.ok(control.includes("items-center"), layout);
  }
  assert.ok(layoutClasses("inline", "control").includes("col-start-1"));
  assert.ok(layoutClasses("inline-end", "control").includes("col-start-2"));
  assert.match(partSource("Choice"), /layouts\.inline\b/);
});

const statusKeys = ["error", "warning", "success"] as const;

// The ink and the mark each status names, as written in the marks of the statuses, which the
// field reads.
const statusMarksSource = readFileSync(
  new URL("../source/components/status-marks.tsx", import.meta.url),
  "utf8",
);
const looks = new Map(
  statusKeys.map((key) => {
    const [, ink = "", mark = ""] =
      new RegExp(`\\b${key}: \\{\\s*ink: "([^"]+)",\\s*mark: (\\w+),`).exec(
        statusMarksSource,
      ) ?? [];
    return [key, { ink, mark }];
  }),
);

test("every status names its ink and its mark", () => {
  assert.match(
    source,
    /import \{ statusLooks \} from "\.\/status-marks\.tsx";/,
  );
  const marks = {
    error: "IconError",
    warning: "IconWarning",
    success: "IconSuccess",
  };
  for (const key of statusKeys) {
    assert.deepEqual(looks.get(key), {
      ink: `text-${key}-ink`,
      mark: marks[key],
    });
  }
});

test("no status is carried by color alone: every message draws its mark", () => {
  const mark = partSource("statusMark");
  assert.match(mark, /statusLooks\[status\]\.mark/);
  assert.match(mark, /<Mark className="size-4" \/>/);
  assert.match(
    partSource("statusWords"),
    /className="sr-only">\{statusLooks\[status\]\.word\}/,
  );
  // Each of the three messages draws the mark of its status, in the ink of its status. The
  // words of an error, a warning and a success say the status to a screen reader, and the
  // words of Base UI's own checks stand beside a control that is marked invalid.
  const messages = partSource("Messages");
  const count = (pattern: RegExp) => [...messages.matchAll(pattern)].length;
  assert.equal(count(/data-slot="field-message"/g), 3);
  assert.equal(count(/statusMark\(/g), 3);
  assert.equal(count(/statusWords\(/g), 2);
  assert.equal(count(/statusLooks\.error\.ink|statusLooks\[status\]\.ink/g), 3);
  assert.match(messages, /hidden has-\[>\[data-slot=field-message\]\]:flex/);
});

test("the root of a field carries its status, and an error makes the field invalid", () => {
  for (const part of ["Field", "Fieldset"]) {
    const code = partSource(part);
    assert.match(code, /data-status=\{status\}/, part);
    assert.match(code, /invalid=\{status === "error" \? true :/, part);
  }
  // An error is Base UI's error, shown at all times, so it is tied to the control.
  assert.match(partSource("Messages"), /<PrimitiveField\.Error\s+match\b/);
});

test("a select takes a label that isn't a native one", () => {
  const field = partSource("Field");
  assert.doesNotMatch(source, /from "\.\/select\.tsx"/);
  assert.match(
    field,
    /\(children\.type as \{ nativeLabel\?: boolean \}\)\.nativeLabel === false/,
  );
  assert.match(field, /nativeLabel=\{!isSelect\}/);
  assert.match(field, /render=\{isSelect \? <div \/> : undefined\}/);
});

test("the word a screen reader hears before a message is the name of its status", () => {
  // The word is read from the list of the statuses by the key of its own status.
  for (const key of statusKeys) {
    assert.match(
      statusMarksSource,
      new RegExp(`\\b${key}: \\{[^}]*word: nameForStatus\\("${key}"\\)`),
      key,
    );
  }
});

// The words of a description and a message are small, so they need AA on the ground.
const floor = 4.5;

test("the description and the ink of every status reach AA on the ground, in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    for (const role of [
      "muted-ink",
      ...statusKeys.map((key) => `${key}-ink`),
    ]) {
      const ratio = contrastRatio(
        resolveColor(document, `role.${role}`).hex,
        ground,
      );
      assert.ok(ratio >= floor, `${theme} ${role}: ${ratio.toFixed(2)}`);
    }
  }
});

test("the measures count the exported parts", () => {
  assert.equal(
    (source.match(/^export const [A-Z]\w* = function/gm) ?? []).length,
    measures.parts,
  );
});

test("the fieldset takes the normal form of a name, because Fieldset ends in t", () => {
  assert.match(source, /export type FieldsetProps\b/);
  assert.match(source, /Fieldset as FieldsetPrimitive\b/);
  assert.match(source, /Form as FormPrimitive\b/);
  assert.doesNotMatch(
    source,
    /PropsForFieldset|PrimitiveFieldset|PrimitiveForm/,
  );
});
