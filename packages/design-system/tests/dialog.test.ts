import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { dialogMeasures as measures } from "../source/components/dialog-measures.ts";
import { closeButtonLook, layerClasses } from "../source/components/layer.ts";
import { sheetMeasures } from "../source/components/sheet-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the dialog, read from its source: a test can't run the component itself. They
// stand in a file of their own, which a server can use, and the checks read it with the part.
const dialogClasses = readFileSync(
  new URL("../source/components/dialog-classes.ts", import.meta.url),
  "utf8",
);
const source = `${dialogClasses}\n${readFileSync(
  new URL("../source/components/dialog.tsx", import.meta.url),
  "utf8",
)}`;

// The classes of one entry of `dialogClasses`.
const classesOf = function classesOf(name: string) {
  const [, classes = ""] =
    new RegExp(`\\b${name}:\\s*"([^"]+)"`).exec(source) ?? [];
  return classes.split(" ");
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 24 for `p-6`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

// A file of Base UI's dialog, to hold the names the classes read to the ones Base UI writes.
const baseUI = function baseUI(path: string) {
  return readFileSync(
    new URL(`../node_modules/@base-ui/react/dialog/${path}`, import.meta.url),
    "utf8",
  );
};

const popup = classesOf("popup");
const motion = classesOf("motion");

test("the dialog exports the nine parts of its brief", () => {
  for (const name of [
    "Dialog",
    "DialogTrigger",
    "DialogContent",
    "DialogHeader",
    "DialogTitle",
    "DialogDescription",
    "DialogBody",
    "DialogFooter",
    "DialogClose",
  ]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
  }
  assert.equal(
    // The context is exported for the Alert dialog: it is not a part.
    (source.match(/^export const (?!DialogModality)[A-Z]/gm) ?? []).length,
    measures.parts,
  );
});

test("a long dialog scrolls in its body, and its head and its actions keep their place", () => {
  // The body is the body of every surface that takes the page over, which the Sheet takes too.
  const body = layerClasses.body.split(" ");
  // The body may get smaller than what it holds, and then it scrolls.
  for (const name of ["min-h-0", "overflow-y-auto", "overscroll-contain"]) {
    assert.ok(body.includes(name), name);
  }
  // It never grows from nothing: Safari on a phone gives such a block no height in a dialog
  // that is as tall as its blocks.
  assert.ok(!body.includes("flex-1"));
  // It reaches both edges of the dialog, keeps the padding inside, and ends on two lines.
  const padding = measures.padding / measures.unit;
  assert.ok(body.includes(`-mx-${padding}`));
  assert.ok(body.includes(`px-${padding}`));
  assert.ok(body.includes(`py-${measures.body.padding / measures.unit}`));
  assert.ok(body.includes("dash-top-bottom"));
  // It takes the keyboard, with the focus outline of the button drawn inside it. A caller
  // can take it out of the order of the Tab key.
  const part = partSource("DialogBody");
  assert.match(part, /tabIndex = 0/);
  assert.match(part, /tabIndex=\{tabIndex\}/);
  assert.match(part, /buttonClasses\.focus/);
  assert.match(part, /layerClasses\.body/);
  assert.ok(
    body.includes(
      `focus-visible:outline-offset-focus-in-${measures.body.focusInset}`,
    ),
  );
});

test("no part of the dialog has a size prop, and every one carries a data-slot", () => {
  assert.doesNotMatch(source, /\bsize\?:/);
  const slots = source.match(/data-slot="dialog[a-z-]*"/g) ?? [];
  assert.ok(slots.length >= measures.parts);
});

test("the dialog takes its shared look from the layers and never retypes it", () => {
  for (const key of ["scrim", "surface"] as const) {
    assert.match(source, new RegExp(`layerClasses\\.${key}\\b`));
  }
  assert.match(partSource("DialogHeader"), /layerClasses\.header/);
  assert.match(partSource("DialogTitle"), /layerClasses\.title/);
  assert.match(partSource("DialogDescription"), /layerClasses\.description/);
  assert.match(partSource("DialogFooter"), /layerClasses\.footer/);
  assert.match(
    source,
    /<Button \{\.\.\.closeButtonLook\} className=\{layerClasses\.close\} \/>/,
  );
  for (const classes of Object.values(layerClasses)) {
    assert.ok(!source.includes(`"${classes}"`), classes);
  }
  // The footer has no fill and no line.
  assert.doesNotMatch(layerClasses.footer, /(?:^| )(?:bg|border)-/);
});

test("the popup stands in the middle without a transform, so the motion owns the translate", () => {
  for (const name of ["fixed", "inset-0", "m-auto", "h-fit", "z-50"]) {
    assert.ok(popup.includes(name), name);
  }
  assert.ok(!popup.some((name) => /(?:^|:)-?translate/.test(name)));
  assert.ok(popup.includes("rounded-control"));
  assert.ok(popup.includes("border"));
});

// The three width classes of the dialog, read from the map beside the popup.
const classesForWidths = function classesForWidths() {
  const [, block = ""] = /widths:\s*\{([^}]+)\}/.exec(source) ?? [];
  return Object.fromEntries<string>(
    [...block.matchAll(/(\w+):\s*"([^"]+)"/g)].map((found) => [
      found[1] ?? "",
      found[2] ?? "",
    ]),
  );
};

test("the popup is as wide as the window less the room, and as tall", () => {
  const room = measures.windowRoom / 16;
  assert.ok(popup.includes(`w-[calc(100%-${room * 2}rem)]`));
  assert.ok(popup.includes(`max-h-[calc(100dvh-${room * 2}rem)]`));
  assert.ok(popup.includes("overflow-y-auto"));
  // The popup names no width: the three widths stand in a map beside it.
  assert.ok(!popup.some((name) => name.startsWith("max-w-")));
});

test("each width of the dialog draws its measure, and the default is 448 pixels", () => {
  const classes = classesForWidths();
  assert.deepEqual(Object.keys(classes), ["small", "default", "large"]);
  assert.deepEqual(Object.keys(measures.widths), Object.keys(classes));
  // `max-w-sm` is 24 rem and `max-w-md` 28 rem in Tailwind. `max-w-160` is 160 units of the
  // space, which is 640 pixels, as a surface of the Sheet from the top or the bottom takes.
  assert.equal(classes.small, "max-w-sm");
  assert.equal(24 * 16, measures.widths.small);
  assert.equal(classes.default, "max-w-md");
  assert.equal(28 * 16, measures.widths.default);
  assert.equal(measures.widths.default, 448);
  assert.equal(classes.large, "max-w-160");
  assert.equal(160 * measures.unit, measures.widths.large);
  assert.equal(measures.widths.large, sheetMeasures.span);
  assert.ok(
    measures.widths.small < measures.widths.default &&
      measures.widths.default < measures.widths.large,
  );
  assert.ok(Object.values(classes).every((name) => name.startsWith("max-w-")));
});

test("the content takes a width, the default when none is given, and puts its class on the popup", () => {
  const content = partSource("DialogContent");
  assert.match(content, /width = "default"/);
  assert.match(content, /classesForDialog\.widths\[width\]/);
  assert.match(
    source,
    /export type DialogWidth = keyof typeof classesForDialog\.widths/,
  );
  // A caller's class still comes last, so it wins.
  assert.ok(
    content.indexOf("classesForDialog.widths[width]") <
      content.lastIndexOf("className,\n"),
  );
});

test("the padding and the gap are the measures", () => {
  assert.equal(pixelsOf(popup, "p"), measures.padding);
  assert.equal(pixelsOf(popup, "gap"), measures.gap);
});

test("the popup is a column of a flex box, never a grid, so Safari on a phone keeps its height", () => {
  // Safari on a phone stretches a grid placed with `inset-0 m-auto h-fit` to its tallest.
  assert.ok(popup.includes("flex"));
  assert.ok(popup.includes("flex-col"));
  assert.ok(!popup.includes("grid"));
  for (const name of ["fixed", "inset-0", "m-auto", "h-fit"]) {
    assert.ok(popup.includes(name), name);
  }
});

test("the actions stand 32 pixels under the last element: the gap and 16 more", () => {
  const footer = classesOf("footer");
  assert.equal(
    pixelsOf(popup, "gap") + pixelsOf(footer, "mt"),
    measures.footerRoom,
  );
  assert.equal(measures.footerRoom, 2 * measures.gap);
  assert.match(partSource("DialogFooter"), /classesForDialog\.footer/);
});

test("the scrim stands under the popup and above the page, and the layers stand at z-50", () => {
  // The scrim is the one of the layers, with its own z-50, and the dialog types none of it.
  assert.match(layerClasses.scrim, /(?:^| )z-50(?: |$)/);
  assert.doesNotMatch(source, /^\s+scrim:/m);
  assert.match(source, /className=\{layerClasses\.scrim\}/);
  assert.ok(
    source.indexOf("<DialogPrimitive.Backdrop") <
      source.indexOf("<DialogPrimitive.Popup\n"),
  );
});

test("the dialog fades and rises 4 pixels, over the motion of the layers, and stops for reduced motion", () => {
  assert.ok(motion.includes("transition-[opacity,translate]"));
  assert.ok(motion.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(motion.includes("motion-reduce:transition-none"));
  assert.ok(motion.includes("data-starting-style:opacity-0"));
  assert.ok(motion.includes("data-ending-style:opacity-0"));
  assert.ok(
    motion.includes(`data-starting-style:translate-y-${measures.rise / 4}`),
  );
  assert.ok(
    motion.includes(`data-ending-style:translate-y-${measures.rise / 4}`),
  );
  assert.equal(measures.motion, 140);
  // Nothing else moves.
  assert.doesNotMatch(motion.join(" "), /scale|rotate|blur/);
});

test("the close button is a ghost icon Button in the ink, set by the layers, named by closeLabel", () => {
  const content = partSource("DialogContent");
  assert.match(content, /hasCloseButton = true/);
  assert.match(content, /closeLabel = "Close"/);
  assert.match(content, /aria-label=\{closeLabel\}/);
  assert.match(content, /\{\.\.\.closeButtonLook\}/);
  assert.match(content, /<IconClose \/>/);
  assert.doesNotMatch(content, /variant="ghost"/);
  assert.equal(closeButtonLook.variant, "ghost");
  assert.equal(closeButtonLook.color, "ink");
  assert.equal(closeButtonLook.size, "icon-small");
  assert.equal(measures.close.size, buttonMeasures.heights.small);
  // 12 pixels from the corner, which is `top-3 end-3`: the end follows the writing direction.
  assert.match(layerClasses.close, /\btop-3\b/);
  assert.match(layerClasses.close, /\bend-3\b/);
  assert.equal(3 * measures.unit, measures.close.room);
});

test("the name keeps clear of the close button, only when the button is there", () => {
  const header = partSource("DialogHeader");
  assert.match(header, /layerClasses\.header/);
  assert.doesNotMatch(header, /pe-8/);
  // The room is the layers': 32 pixels at the end, where the surface has `data-close-button`.
  assert.match(layerClasses.header, /group-data-\[close-button\]\/layer:pe-8/);
  assert.match(layerClasses.surface, /(?:^| )group\/layer(?: |$)/);
  assert.equal(8 * measures.unit, measures.closeClearance);
  // The button is 12 pixels in and 32 wide: 44 from the edge. The padding is 24, and the
  // clearance 32 leaves 12 pixels of air.
  assert.ok(
    measures.padding + measures.closeClearance >
      measures.close.room + measures.close.size,
  );
  assert.match(partSource("DialogContent"), /data-close-button=/);
});

test("the dialog can be held open in a figure, with no scrim because it is not modal, and takes a container", () => {
  const content = partSource("DialogContent");
  assert.doesNotMatch(source, /hasScrim/);
  assert.match(content, /useContext\(DialogModality\)/);
  assert.match(source, /<DialogModality value=\{modal\}>/);
  assert.doesNotMatch(source, /dialogModality|\.Provider/);
  // A dialog that is not fully modal, `false` or `"trap-focus"`, draws no scrim.
  assert.match(source, /`false` or to `"trap-focus"`/);
  assert.match(content, /modal === true \?/);
  assert.match(
    source,
    /export const Dialog = function Dialog\(\{ modal = true/,
  );
  assert.match(content, /Portal container=\{container\}/);
});

test("the popup and the scrim move with the names Base UI writes", () => {
  for (const name of ["data-starting-style", "data-ending-style"]) {
    assert.ok(
      motion.some((value) => value.startsWith(name)),
      name,
    );
    assert.ok(layerClasses.scrim.includes(name), name);
    assert.ok(
      baseUI("popup/DialogPopupDataAttributes.d.ts").includes(`"${name}"`),
    );
    assert.ok(
      baseUI("backdrop/DialogBackdropDataAttributes.d.ts").includes(
        `"${name}"`,
      ),
    );
  }
});

test("the comment says a dialog without a title has no name", () => {
  assert.match(source, /without one it has no name/);
});

test("the letters of the dialog reach AA on the ground, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const hex = (role: string) => resolveColor(document, `role.${role}`).hex;
    for (const role of ["ink", "muted-ink"]) {
      const ratio = contrastRatio(hex(role), hex("ground"));
      assert.ok(ratio >= 4.5, `${theme} ${role}: ${ratio.toFixed(2)}`);
    }
  }
});

test("no class of the dialog is built from a variable", () => {
  assert.doesNotMatch(source, /className=\{`/);
});
