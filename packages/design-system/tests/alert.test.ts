import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { alertMeasures as measures } from "../source/components/alert-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { statuses } from "../source/statuses.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare } from "./source-classes.ts";

// The classes of the alert, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
const source = read("alert.tsx");
const marks = read("status-marks.tsx");

const { unit } = measures;

// The classes of a named constant in the source.
const classesOf = function classesOf(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =\\s*"([^"]+)"`).exec(source) ?? [];
  assert.notEqual(text, "", name);
  return text.split(" ");
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The classes a part merges: the first string after `classNames(`.
const classesInPart = function classesInPart(name: string) {
  const [, text = ""] = /classNames\(\s*"([^"]+)"/.exec(partSource(name)) ?? [];
  assert.notEqual(text, "", name);
  return text.split(" ");
};

// The pixels a class of the unit of space draws, such as 20 for `p-5`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * unit;
};

const root = classesOf("classesForRoot");
const body = partSource("Alert");
const title = classesInPart("AlertTitle");
const description = classesInPart("AlertDescription");
const action = classesInPart("AlertAction");
const close = partSource("AlertClose");

// The ink of each status in a theme, and the ground of the page.
const inksOf = function inksOf(theme: (typeof themes)[number]) {
  const document = themeDocument(theme);
  return {
    ground: resolveColor(document, "role.ground").hex,
    ink: resolveColor(document, "role.ink").hex,
    status: (key: string) => resolveColor(document, `role.${key}-ink`).hex,
  };
};

// The field of a status in a theme, the tile on that field, and the sign in the tile. Every
// status is drawn the same way: a wash of its ink for the field, a stronger wash of the same
// ink for the tile, and the ink itself for the sign.
const shapeOf = function shapeOf(theme: (typeof themes)[number], key: string) {
  const { ground, status } = inksOf(theme);
  const fill = mixOnto(status(key), ground, measures.field.wash / 100);
  return {
    field: fill,
    tile: mixOnto(status(key), fill, measures.tile.wash[theme] / 100),
    sign: status(key),
  };
};

test("the shape is a field of the ink at 10 percent, a hairline at 24, and the corner of a control", () => {
  assert.ok(root.includes(`bg-current/${keyForShare(measures.field.wash)}`));
  assert.ok(root.includes("border"));
  assert.ok(root.includes(`border-current/${measures.field.line}`));
  assert.ok(root.includes("rounded-control"));
  assert.equal(pixelsOf(root, "p"), measures.field.padding);
  // The status sets the current color on the root, so the field and the line follow it.
  assert.match(body, /classNames\(classesForRoot, ink, className\)/);
});

test("the shape has no shadow, no ring and no gradient", () => {
  for (const name of root) {
    assert.ok(!/^(?:shadow|ring|bg-linear|bg-radial|bg-gradient)/.test(name));
  }
});

test("the status stands in the tile that the Toast shares, first in the row", () => {
  assert.ok(
    body.includes('<StatusTile status={status} className="order-1" />'),
  );
  // The numbers the page shows are the ones the shared tile draws.
  const shared = read("status-tile.tsx");
  assert.ok(shared.includes(`flex size-${measures.tile.size / unit} shrink-0`));
  assert.ok(
    shared.includes(
      `const classesInTile = "size-${measures.tile.mark / unit}";`,
    ),
  );
  assert.ok(
    shared.includes(
      `bg-current/${keyForShare(measures.tile.wash.dark)} light:bg-current/${keyForShare(measures.tile.wash.light)}`,
    ),
  );
  assert.equal(pixelsOf(root, "gap-x"), measures.tile.gap);
});

test("a warning is drawn as the other statuses are: the alert names no yellow of its own", () => {
  const code = source.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /innovation-yellow|light:/);
  assert.doesNotMatch(
    read("status-tile.tsx").replace(/^\s*\/\/.*$/gm, ""),
    /innovation-yellow/,
  );
});

test("the title is one line as tall as the tile: the sub-heading line and 2 pixels each side", () => {
  for (const name of [
    "text-sub-heading",
    "font-bold",
    "text-ink",
    "order-2",
    "flex-1",
  ]) {
    assert.ok(title.includes(name), name);
  }
  assert.equal(pixelsOf(title, "py"), measures.titleRoom);
  const lineHeight = 24;
  assert.equal(lineHeight + 2 * measures.titleRoom, measures.tile.size);
  assert.match(
    partSource("AlertTitle"),
    /level === undefined \? "p" : headings\[level\]/,
  );
  assert.match(source, /const headings = \{ 2: "h2", 3: "h3", 4: "h4"/);
});

test("the words and the actions start past the tile, and take the whole width on a phone", () => {
  const indent = measures.tile.size + measures.tile.gap;
  for (const classes of [description, action]) {
    assert.ok(classes.includes("basis-full"));
    assert.equal(pixelsOf(classes, "ps"), indent);
    assert.ok(classes.includes("max-phone:ps-0"));
  }
  assert.equal(pixelsOf(description, "pt"), measures.descriptionRoom);
  assert.ok(description.includes("order-4"));
  assert.ok(action.includes("order-5"));
});

test("the description is the body style in the ink, at most 640 pixels, with links that stand out", () => {
  for (const name of [
    "text-body",
    "text-ink",
    "[&_a]:underline",
    "[&_a]:font-semi-bold",
  ]) {
    assert.ok(description.includes(name), name);
  }
  assert.match(
    partSource("AlertDescription"),
    new RegExp(`className="max-w-${measures.descriptionWidth / unit}"`),
  );
  // On a touch screen a link takes a press 44 pixels tall, as the Button does.
  for (const name of [
    "[&_a]:relative",
    "[&_a]:whitespace-nowrap",
    "[&_a]:pointer-coarse:after:absolute",
    "[&_a]:pointer-coarse:after:min-h-11",
  ]) {
    assert.ok(description.includes(name), name);
  }
  // A link keeps the focus outline the base styles give every link: the alert sets none.
  assert.ok(!description.some((name) => name.includes("outline")));
});

test("the actions stand 16 pixels under the words, 8 pixels apart, and wrap", () => {
  assert.equal(pixelsOf(action, "pt"), measures.actions.room);
  assert.equal(pixelsOf(action, "gap"), measures.actions.gap);
  assert.ok(action.includes("flex-wrap"));
});

test("the close button is a small ghost button with a name, with its cross on the padding", () => {
  assert.match(close, /<Button/);
  assert.match(close, /variant="ghost"/);
  assert.match(close, /size="icon-small"/);
  assert.match(close, /aria-label=\{label\}/);
  assert.match(close, /label = "Close"/);
  assert.match(close, /<IconClose \/>/);
  // It is taken up and out by the same step, into the room of the field, so its cross stands
  // on the padding at the top and at the end, clear above the description.
  const step = String(-measures.close.offset / 4);
  assert.match(close, new RegExp(`"order-3 -me-${step} -mt-${step}"`));
  assert.equal(
    measures.close.offset + (measures.close.size - measures.close.cross) / 2,
    0,
  );
  assert.ok(measures.close.offset + measures.close.size < measures.tile.size);
});

test("the role is status, and alert only where the alert is urgent", () => {
  assert.match(body, /isUrgent = false/);
  assert.match(body, /role=\{isUrgent \? "alert" : "status"\}/);
  assert.match(source, /status = "note"/);
});

test("the comment of the alert says what a screen reader hears", () => {
  assert.match(
    source,
    /in the page when it loads is not\s+\/\/ announced at all/,
  );
  assert.match(
    source,
    /Only an error that a\s+\/\/ person must act on now is urgent/,
  );
});

test("the alert says its status with a mark and an unseen word, never by color alone", () => {
  // The tile draws the sign and the unseen word, and the test of the tile holds them.
  assert.match(body, /<StatusTile status=\{status\}/);
  assert.match(marks, /\.\.\.statusLooks/);
  // The marks stand apart from the Field, so an Alert never loads the machinery of a form.
  assert.doesNotMatch(marks, /from "\.\/field\.tsx"/);
  // Only a message of a field draws the circled mark, so the note, which no field shows, has none.
  assert.match(
    marks,
    /note: \{ ink: "text-note-ink", word: nameForStatus\("note"\) \}/,
  );
  // The word of each status is its name, read from the list of the statuses.
  for (const status of statuses) {
    assert.match(
      marks,
      new RegExp(
        `${status.key}: \\{[^}]*word: nameForStatus\\("${status.key}"\\)`,
      ),
      status.key,
    );
  }
});

test("the measures count the statuses and the exported parts", () => {
  assert.equal(statuses.length, measures.statuses);
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

test("every piece sets its data-slot", () => {
  for (const name of [
    "Alert",
    "AlertTitle",
    "AlertDescription",
    "AlertAction",
    "AlertClose",
  ]) {
    assert.match(partSource(name), /data-slot="alert[\w-]*"/, name);
  }
});

test("the alert has no motion of its own, so reduced motion changes nothing", () => {
  assert.ok(
    !/transition|animate-|duration-|motion-/.test(
      source.replace(/^\s*\/\/.*$/gm, ""),
    ),
  );
});

test("the alert holds no color of its own: every ink is a role of the theme", () => {
  const code = source.replace(/^\s*\/\/.*$/gm, "");
  assert.ok(!/#[0-9a-f]{3,8}\b|rgb\(|oklch\(/i.test(code));
});

test("the title reaches AA on the field of every status, in each theme", () => {
  for (const theme of themes) {
    const { ink } = inksOf(theme);
    for (const { key } of statuses) {
      const { field: fill } = shapeOf(theme, key);
      const ratio = contrastRatio(ink, fill);
      assert.ok(
        ratio >= measures.contrast.words,
        `${theme} ${key} title: ${ratio.toFixed(2)}`,
      );
    }
  }
});

test("the description reaches AA on the field of every status, in each theme", () => {
  for (const theme of themes) {
    const { ink } = inksOf(theme);
    for (const { key } of statuses) {
      const ratio = contrastRatio(ink, shapeOf(theme, key).field);
      assert.ok(
        ratio >= measures.contrast.words,
        `${theme} ${key} words: ${ratio.toFixed(2)}`,
      );
    }
  }
});

test("the sign reaches three to one on its tile for every status, in each theme", () => {
  for (const theme of themes) {
    for (const { key } of statuses) {
      const { tile, sign } = shapeOf(theme, key);
      const ratio = contrastRatio(sign, tile);
      assert.ok(
        ratio >= measures.contrast.mark,
        `${theme} ${key} sign: ${ratio.toFixed(2)}`,
      );
    }
  }
});

test("the ink class of each status is the role named after it", () => {
  for (const status of statuses) {
    assert.match(
      marks,
      new RegExp(`${status.key}: \\{\\s*ink: "text-${status.key}-ink"`),
      status.key,
    );
  }
});
