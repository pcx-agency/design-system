import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { buttonClasses } from "../source/components/button-classes.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { resizableMeasures as measures } from "../source/components/resizable-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// Written against `react-resizable-panels` 4.27.2, the version installed in the package. The
// tests below read its code for the attributes the classes name, so an upgrade that changes
// them fails here before it changes the look.
const version = "4.27.2";

// The classes of the resizable, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/resizable.tsx", import.meta.url),
  "utf8",
);

const outside = function outside(name: string) {
  return readFileSync(
    new URL(`../node_modules/react-resizable-panels/${name}`, import.meta.url),
    "utf8",
  );
};

const themeSheet = readFileSync(
  new URL("../generated/theme.css", import.meta.url),
  "utf8",
);

// The classes of a named constant in the source, joined from its strings.
const classesOf = function classesOf(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =\\s*(?:\`|")([^"\`]+)(?:\`|")`).exec(source) ??
    [];
  return text.split(" ");
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

const handle = classesOf("classesForHandle");
const grip = classesOf("classesForGrip");

test("the tests were written for the installed version of the package", () => {
  assert.equal(JSON.parse(outside("package.json")).version, version);
  assert.match(source, /4\.27\.2/);
});

test("the unit and the time are the menu's, and the touch is the button's", () => {
  assert.equal(measures.unit, menuMeasures.unit);
  assert.equal(measures.motion, menuMeasures.motion);
  assert.equal(measures.target.coarse, buttonMeasures.touch);
});

test("the line is a hairline in the quiet line in every state, and draws no line over it", () => {
  assert.match(themeSheet, new RegExp(`--line-hairline: ${measures.line}px;`));
  assert.ok(handle.includes("bg-line"));
  assert.ok(handle.includes("rounded-pill"));
  assert.ok(handle.includes("aria-[orientation=vertical]:w-(--line-hairline)"));
  assert.ok(
    handle.includes("aria-[orientation=horizontal]:h-(--line-hairline)"),
  );
  // Nothing of the line changes with a state, so nothing runs into the corner of the box.
  assert.ok(!handle.some((name) => name.includes("separator=")));
  assert.ok(!handle.some((name) => name.includes("after:")));
  assert.ok(!handle.some((name) => name.includes("electric-blue")));
});

test("the grip turns blue under the pointer, while dragged and in focus, and in no other state", () => {
  for (const state of ["hover", "active", "focus"]) {
    assert.ok(
      grip.includes(
        `group-data-[separator=${state}]/handle:bg-electric-blue-ink`,
      ),
      state,
    );
  }
  assert.ok(!grip.some((name) => name.includes("separator=disabled")));
  assert.ok(!grip.some((name) => name.includes("separator=inactive")));
});

test("the grip grows along the line under the pointer and while dragged, from 32 to 40 pixels", () => {
  const scale = (measures.grip.grown / measures.grip.length) * 100;
  assert.equal(scale, 125);
  assert.equal(measures.grip.grown % measures.unit, 0);
  for (const state of ["hover", "active"]) {
    assert.ok(
      grip.includes(
        `group-aria-[orientation=vertical]/handle:group-data-[separator=${state}]/handle:scale-y-${scale}`,
      ),
      state,
    );
    assert.ok(
      grip.includes(
        `group-aria-[orientation=horizontal]/handle:group-data-[separator=${state}]/handle:scale-x-${scale}`,
      ),
      state,
    );
  }
  // The focus alone keeps the grip at its size, so the outline around it keeps its form.
  assert.ok(!grip.some((name) => /separator=focus.*scale/.test(name)));
});

test("the classes read what the package writes: data-separator and aria-orientation", () => {
  const code = outside("dist/react-resizable-panels.js");
  assert.match(code, /"data-separator": \$/);
  // The state is one of these five: the package sets each of them in this order.
  assert.match(code, /\$ = "disabled"/);
  assert.match(code, /\$ = "active"/);
  assert.match(code, /\$ = "focus"/);
  assert.match(code, /state: "hover"/);
  assert.match(code, /state: "inactive"/);
  // The line between panels side by side is vertical: the package turns the group's axis.
  assert.match(code, /n === "horizontal" \? "vertical" : "horizontal"/);
  assert.match(code, /"aria-orientation": B/);
  // ShadCN's rule reads the orientation of the group, which the package never writes.
  assert.ok(!source.includes("aria-[orientation=vertical]:flex-col"));
});

test("the grip is 4 by 32 pixels with round ends in Slate, and the screen reader passes it by", () => {
  assert.equal(measures.grip.thickness % measures.unit, 0);
  assert.equal(measures.grip.length % measures.unit, 0);
  const thickness = measures.grip.thickness / measures.unit;
  const length = measures.grip.length / measures.unit;
  assert.ok(grip.includes("rounded-pill"));
  assert.ok(grip.includes("bg-field-line"));
  assert.ok(
    grip.includes(`group-aria-[orientation=vertical]/handle:h-${length}`),
  );
  assert.ok(
    grip.includes(`group-aria-[orientation=vertical]/handle:w-${thickness}`),
  );
  assert.ok(
    grip.includes(`group-aria-[orientation=horizontal]/handle:h-${thickness}`),
  );
  assert.ok(
    grip.includes(`group-aria-[orientation=horizontal]/handle:w-${length}`),
  );
  assert.match(source, /data-slot="resizable-grip"\s+aria-hidden="true"/);
  assert.match(source, /hasGrip = false/);
});

test("a handle always draws its grip, and one a caller turned off shows only in a state", () => {
  const code = partSource("ResizableHandle");
  // The grip is drawn whatever the prop says, so the focus always has a shape to stand around.
  assert.doesNotMatch(code, /hasGrip \?\s*\(/);
  assert.match(code, /hasGrip \? undefined : classesForHiddenGrip/);
  const hidden = classesOf("classesForHiddenGrip");
  assert.ok(hidden.includes("opacity-0"));
  for (const state of [
    "group-focus-visible/handle",
    "group-data-[separator=hover]/handle",
    "group-data-[separator=active]/handle",
  ]) {
    assert.ok(hidden.includes(`${state}:opacity-100`), state);
  }
});

test("beside a panel with no room the grip moves wholly into the open panel", () => {
  const edge = classesOf("classesForGripAtEdge");
  assert.deepEqual(edge, [
    "aria-[orientation=vertical]:[[data-empty]+&>span]:left-0",
    "aria-[orientation=vertical]:[&:has(+[data-empty])>span]:right-0",
    "aria-[orientation=vertical]:[&:has(+[data-empty])>span]:left-auto",
    "aria-[orientation=horizontal]:[[data-empty]+&>span]:top-0",
    "aria-[orientation=horizontal]:[&:has(+[data-empty])>span]:bottom-0",
    "aria-[orientation=horizontal]:[&:has(+[data-empty])>span]:top-auto",
  ]);
  assert.match(partSource("ResizableHandle"), /classesForGripAtEdge/);
});

test("the handle takes its name from the label, which a caller must give", () => {
  const code = partSource("ResizableHandle");
  assert.match(code, /aria-label=\{label\}/);
  assert.match(source, /\n {2}label: string;/);
  assert.doesNotMatch(source, /label\?: string/);
});

test("the grip wears the focus outline of the button, and the line draws none", () => {
  // The button's classes, with the focus read from the line, which is what takes the focus.
  const worn = buttonClasses.focus
    .split(" ")
    .map((name) =>
      name.replace("focus-visible:", "group-focus-visible/handle:"),
    );
  for (const name of worn) {
    assert.ok(grip.includes(name), name);
  }
  assert.ok(handle.includes("outline-none"));
  assert.ok(!handle.some((name) => name.includes("focus-visible")));
  assert.doesNotMatch(partSource("ResizableHandle"), /buttonClasses\.focus/);
  assert.ok(buttonClasses.focus.includes("outline-focus"));
  // The disabled look is the button's, and the group marks itself, so the handles read it.
  const code = partSource("ResizableHandle");
  assert.match(source, /buttonClasses\.disabled\b/);
  assert.match(code, /data-disabled=\{disabled \? "" : undefined\}/);
  assert.match(
    partSource("ResizableGroup"),
    /data-disabled=\{disabled \? "" : undefined\}/,
  );
  assert.match(source, /in-data-disabled:pointer-events-none/);
  assert.match(source, /in-data-disabled:opacity-50/);
  assert.ok(!handle.includes("data-disabled:opacity-50"));
});

test("the box that takes a press is the package's, widened to the touch target for a finger", () => {
  assert.deepEqual(measures.target, { fine: 10, coarse: 44 });
  assert.match(source, /const targetSizes = \{ coarse: 44, fine: 10 \};/);
  assert.match(
    partSource("ResizableGroup"),
    /resizeTargetMinimumSize = targetSizes/,
  );
  // The package's own defaults, which a mouse keeps.
  const code = outside("dist/react-resizable-panels.js");
  assert.match(code, /coarse: 20,/);
  assert.match(code, /fine: 10/);
  assert.match(code, /pointer:coarse/);
});

test("the keys are the package's: the arrows, Home, End, Enter and F6", () => {
  const code = outside("dist/react-resizable-panels.js");
  for (const key of [
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowUp",
    "End",
    "Enter",
    "F6",
    "Home",
  ]) {
    assert.match(code, new RegExp(`case "${key}": \\{`), key);
  }
  // An arrow moves the line this share of the group, where no snap size stands nearer.
  assert.match(code, new RegExp(`const Fc = ${measures.step};`));
  // The line takes the focus by the keyboard and takes no tab stop when it can't be used.
  assert.match(code, /tabIndex: i \? void 0 : b/);
  assert.match(code, /role: "separator"/);
});

test("the grip changes in the time of the layers, and with reduced motion it only changes", () => {
  assert.ok(grip.includes("transition"));
  assert.ok(grip.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(grip.includes("motion-reduce:transition-none"));
  // The line never moves or fades.
  assert.ok(!handle.some((name) => name.includes("transition")));
});

test("the group clips, as the package draws it, so nothing of a handle reaches past its ends", () => {
  assert.doesNotMatch(partSource("ResizableGroup"), /overflow/);
  assert.match(
    outside("dist/react-resizable-panels.js"),
    /overflow: "hidden",\s+position:/,
  );
});

test("a panel never scrolls, and a panel with no room left shows nothing", () => {
  const code = partSource("ResizablePanel");
  // The package lets the box inside a panel scroll, so the part has to say it doesn't.
  assert.match(
    outside("dist/react-resizable-panels.js"),
    /maxWidth: "100%",\s+flexGrow: 1,\s+overflow: "auto"/,
  );
  assert.match(code, /overflow: "hidden",/);
  // Under one pixel the panel is empty: the eye, a screen reader and the Tab key pass it by,
  // and its words stay in the HTML.
  assert.match(code, /setIsEmpty\(size\.inPixels < 1\)/);
  assert.match(code, /visibility: isEmpty \? "hidden" : undefined/);
  assert.match(code, /data-empty=\{isEmpty \? "" : undefined\}/);
  assert.match(code, /onResize\?\.\(size, id, previous\)/);
});

test("every piece carries its slot, takes its props from the package, and has no shadow", () => {
  for (const slot of [
    "resizable-group",
    "resizable-panel",
    "resizable-handle",
    "resizable-grip",
  ]) {
    assert.ok(source.includes(`data-slot="${slot}"`), slot);
  }
  assert.match(source, /export type ResizableGroupProps = GroupProps;/);
  assert.match(source, /export type PropsForResizablePanel = PanelProps;/);
  assert.match(source, /export type ResizableHandleProps = Omit</);
  assert.doesNotMatch(source, /shadow|ring-|blur|gradient/);
});

test("the part exports its three pieces and one hook, and a page never imports the package", () => {
  const exported = [...source.matchAll(/^export const (\w+)/gm)].map(
    (match) => match[1],
  );
  assert.equal(
    exported.filter((name) => !name?.startsWith("use")).length,
    measures.parts,
  );
  assert.equal(
    exported.filter((name) => name?.startsWith("use")).length,
    measures.hooks,
  );
  assert.equal(
    (source.match(/from "react-resizable-panels"/g) ?? []).length,
    2,
  );
  assert.doesNotMatch(source, /react-resizable-panels\/|\.css"/);
});

test("the line that is found and the grip reach three to one on the ground, in each theme", () => {
  assert.ok(themes.length > 0);
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const blue = resolveColor(document, "role.electric-blue-ink");
    assert.equal(blue.alpha, 1, `${theme} blue is opaque`);
    assert.ok(
      contrastRatio(blue.hex, ground) >= measures.contrast,
      `${theme} blue line`,
    );
    // The grip is a mark a person looks for, in Slate, the line of a field.
    const gripColor = resolveColor(document, "role.field-line");
    assert.equal(gripColor.alpha, 1, `${theme} grip is opaque`);
    assert.ok(
      contrastRatio(gripColor.hex, ground) >= measures.contrast,
      `${theme} grip`,
    );
    // The focus outline is the button's: the focus color on the ground.
    const focus = resolveColor(document, "role.focus").hex;
    assert.ok(
      contrastRatio(focus, ground) >= measures.contrast,
      `${theme} focus outline`,
    );
  }
});
