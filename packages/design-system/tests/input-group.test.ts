import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { inputGroupMeasures as measures } from "../source/components/input-group-measures.ts";
import { inputMeasures } from "../source/components/input-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf } from "./source-classes.ts";

// The classes of the input group, read from its source: a test can't run the components
// themselves.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}.tsx`, import.meta.url),
    "utf8",
  );
};

const source = read("input-group");
const input = read("input");
const button = read("button");

// The constants of the source, by name: the classes of the group and of the control.
const constant = function constant(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =\\s*(?:\`|")([^"\`]+)(?:\`|");`).exec(source) ??
    [];
  assert.notEqual(text, "", name);
  return text.split(" ");
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const rest = source.slice(start + 1);
  const next = rest.search(/\n(?:export )?const /);
  return next === -1 ? rest : rest.slice(0, next);
};

const unit = 4;

// The pixels a class of the unit of space draws, such as 8 for `h-8`.
const pixelsOf = function pixelsOf(classes: string, prefix: string) {
  const [, number = ""] =
    new RegExp(`(?:^|\\s)${prefix}-([\\d.]+)(?:\\s|$)`).exec(classes) ?? [];
  assert.notEqual(number, "", `${prefix} in ${classes}`);
  return Number(number) * unit;
};

const group = constant("groupLook");
const inputBase = baseOf(input);

// The pixels a variable of the group holds, such as 16 for `[--input-group-mark:--spacing(4)]`.
const variableOf = function variableOf(name: string) {
  const [, steps = ""] =
    new RegExp(`^\\[--input-group-${name}:--spacing\\((\\d+)\\)\\]$`).exec(
      group.find((item) => item.startsWith(`[--input-group-${name}:`)) ?? "",
    ) ?? [];
  assert.notEqual(steps, "", name);
  return Number(steps) * unit;
};

test("the group has no role of its own and takes its look from inputVariants", () => {
  const part = partSource("InputGroup");
  assert.doesNotMatch(part, /role=/);
  assert.match(part, /data-disabled=/);
  assert.match(part, /inputVariants\(\)/);
  // The line, the corner and the status lines are the field's, so they are never retyped.
  const retyped = [
    "rounded-control",
    `border-${measures.lineRole}`,
    "in-data-[status=warning]:border-warning-ink",
    "in-data-[status=success]:border-success-ink",
  ];
  for (const name of retyped) {
    assert.ok(inputBase.split(" ").includes(name), `inputVariants: ${name}`);
    assert.ok(
      !source.split(/[\s"`]+/).includes(name),
      `the group retypes ${name}`,
    );
  }
});

test("the group has the height of the default button, from the field", () => {
  const height = pixelsOf(inputBase, "h");
  assert.equal(height, buttonMeasures.heights.default);
  assert.equal(height % unit, 0);
});

// The owner's word of 2026-12-08: the group has one size, and a project that needs a smaller
// or a larger one draws it on top of this one.
test("the group and its parts have no size", () => {
  const code = source.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /\b(?:small|large):|data-size|InputGroupSize\b/);
  for (const name of ["InputGroup", "InputGroupInput", "InputGroupText"]) {
    const part = partSource(name).replace(/^\s*\/\/.*$/gm, "");
    assert.doesNotMatch(part, /\bsize\b(?!-)/, name);
  }
});

test("the group is one line: it never stacks its parts and has no place above or below the input", () => {
  assert.ok(!group.some((name) => /flex-col|h-auto|block/.test(name)));
  assert.doesNotMatch(
    source,
    /block-(start|end)|MultiLineInput|multi-line-input/,
  );
});

test("the group holds the focus outline of the button, from whatever has the focus inside it", () => {
  assert.ok(inputBase.split(" ").includes("outline-focus"));
  // The control and a button inside both count, so the outline is around the whole group.
  const inside = "has-[:focus-visible]";
  assert.ok(group.includes(`${inside}:outline-(length:--line-strong)`));
  assert.ok(group.includes(`${inside}:outline-offset-focus`));
  assert.ok(!group.some((name) => name.includes("input-group-control]:focus")));
  const buttonBase = baseOf(button);
  assert.ok(buttonBase.includes("focus-visible:outline-offset-focus"));
  assert.ok(
    buttonBase.includes("focus-visible:outline-(length:--line-strong)"),
  );
});

test("an invalid control gives the group the error line, and a status around it gives the others", () => {
  assert.ok(
    group.includes(
      "has-[[data-slot=input-group-control][aria-invalid=true]]:border-error-ink",
    ),
  );
  assert.ok(
    group.includes(
      "has-[[data-slot=input-group-control][data-invalid]]:border-error-ink",
    ),
  );
  assert.ok(inputBase.includes("in-data-[status=warning]:border-warning-ink"));
  assert.ok(inputBase.includes("in-data-[status=success]:border-success-ink"));
});

test("a disabled group is at half opacity and takes no pointer events", () => {
  for (const state of [":disabled", "[data-disabled]"]) {
    const has = `has-[[data-slot=input-group-control]${state}]`;
    assert.ok(group.includes(`${has}:opacity-50`), state);
    assert.ok(group.includes(`${has}:pointer-events-none`), state);
  }
  assert.ok(inputBase.includes("data-disabled:opacity-50"));
  assert.ok(inputBase.includes("data-disabled:pointer-events-none"));
});

test("the group has no side padding of its own, and its parts hold the room", () => {
  assert.ok(group.includes("px-0"));
  assert.ok(
    group.includes(
      "has-[>[data-align=inline-start]]:[&>[data-slot=input-group-control]]:pl-2",
    ),
  );
  assert.ok(
    group.includes(
      "has-[>[data-align=inline-end]]:[&>[data-slot=input-group-control]]:pr-2",
    ),
  );
});

test("a mark is 16 pixels", () => {
  assert.equal(variableOf("mark"), 16);
  const addon = partSource("InputGroupAddon");
  assert.ok(
    source.includes("[&>svg:not([class*='size-'])]:size-(--input-group-mark)"),
  );
  assert.doesNotMatch(addon, /size-4|size-5/);
});

test("the side room of the group is the padding of the field", () => {
  assert.equal(variableOf("padding"), pixelsOf(inputBase, "px"));
});

test("an add-on has two places, and the marks and words in it are in the muted ink", () => {
  for (const align of ["inline-start", "inline-end"]) {
    assert.match(source, new RegExp(`"?${align}"?:\\s*\\n?\\s*"`), align);
  }
  const [, addon = ""] =
    /inputGroupAddonVariants = cva\(\s*"([^"]+)"/.exec(source) ?? [];
  assert.ok(addon.split(" ").includes("text-muted-ink"));
  assert.ok(partSource("InputGroupText").includes("text-muted-ink"));
});

test("an add-on that holds a button keeps the button 4 pixels from the edge of the line", () => {
  // The line is one pixel, so the add-on keeps the rest of the inset.
  for (const side of ["pl", "pr"]) {
    const classes = `has-[>button]:${side}-0.75`;
    assert.ok(source.includes(classes), classes);
    const kept = Number(classes.split("-").at(-1)) * measures.unit;
    assert.equal(kept + measures.line, measures.buttonInset);
  }
});

test("the measures are the numbers the classes draw", () => {
  assert.equal(pixelsOf(inputBase, "h"), measures.height);
  assert.equal(pixelsOf(inputBase, "px"), measures.padding);
  assert.equal(variableOf("padding"), measures.padding);
  assert.equal(variableOf("mark"), measures.mark);
  assert.equal(
    measures.buttonHeight,
    measures.height - 2 * measures.buttonInset,
  );
  // The room between the input and an add-on at its side.
  assert.ok(
    group.some((name) =>
      name.endsWith("[&>[data-slot=input-group-control]]:pl-2"),
    ),
  );
  assert.equal(2 * measures.unit, measures.room);
  // The line at rest, and how long it takes to change color. The group sets no duration in its
  // own classes, so the one it draws is the input's.
  assert.ok(inputBase.split(" ").includes(`border-${measures.lineRole}`));
  assert.doesNotMatch(source, /\bduration-/);
  assert.match(source, /inputVariants\(\)/);
  assert.equal(measures.motion, inputMeasures.motion);
  assert.ok(inputBase.split(" ").includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.equal(
    (source.match(/export const InputGroup\w*\s*=/g) ?? []).length,
    measures.parts,
  );
  assert.equal(
    (source.match(/"inline-(?:start|end)":/g) ?? []).length,
    measures.places,
  );
});

test("a disabled group disables the input and the buttons inside it", () => {
  assert.match(source, /isDisabled: disabled/);
  for (const name of ["InputGroupInput", "InputGroupButton"]) {
    assert.match(
      partSource(name),
      /disabled=\{isDisabled \|\| disabled\}/,
      name,
    );
  }
});

test("a press on an add-on that is not a button moves the focus to the control", () => {
  const part = partSource("InputGroupAddon");
  assert.match(part, /closest\("button"\)/);
  assert.match(
    part,
    /querySelector<HTMLElement>\(\s*"\[data-slot=input-group-control\]"/,
  );
  assert.match(part, /\.focus\(\)/);
});

test("the control has no line, no corner and no outline of its own, and fills the room", () => {
  const control = constant("classesForControl");
  for (const name of [
    "border-0",
    "rounded-none",
    "outline-none",
    "bg-transparent",
    "h-full",
  ]) {
    assert.ok(control.includes(name), name);
  }
  // `outline-none` with a variant would leave the outline in place when the control is quiet.
  assert.ok(!control.some((name) => /:outline-none$/.test(name)));
  // The group dims everything at once, so a disabled control stays at full opacity.
  assert.ok(control.includes("disabled:opacity-100"));
  assert.match(partSource("InputGroupInput"), /<Input\b/);
});

test("the input of the group is the control the group reads", () => {
  assert.match(
    partSource("InputGroupInput"),
    /data-slot="input-group-control"/,
  );
});

// The fault this names: the outline of a button stands outside it, and a button of the group
// stands 4 pixels from the line, so its outline crossed the line of the group.
test("a button of the group that has the focus draws its line inside its own edge, in the color of its letters", () => {
  const part = partSource("InputGroupButton");
  assert.ok(part.includes("focus-visible:outline-offset-focus-in-2!"));
  assert.ok(part.includes("outline-current!"));
});

test("a button of the group is the Button, 8 pixels shorter than the group", () => {
  const part = partSource("InputGroupButton");
  assert.match(part, /<Button\b/);
  assert.ok(part.includes("rounded-control-in-1!"));
  assert.doesNotMatch(part, /cva\(|rounded-control "/);
  // The group is 40 pixels tall, so the buttons it takes are 32.
  const [, sizes = ""] =
    /inputGroupButtonSizes = \{([^]+?)\} as const/.exec(source) ?? [];
  const buttonHeights: Record<string, number> = {
    "small": buttonMeasures.heights.small,
    "icon-small": buttonMeasures.heights.small,
  };
  for (const kind of ["text", "icon"]) {
    const [, buttonSize = ""] =
      new RegExp(`\\b${kind}: "([a-z-]+)"`).exec(sizes) ?? [];
    assert.equal(
      buttonHeights[buttonSize],
      measures.height - 2 * measures.buttonInset,
      kind,
    );
  }
});

test("the rest of the group follows the rules of the field", () => {
  assert.doesNotMatch(source, /shadow|gradient|#[0-9a-f]{3,8}\b/i);
  assert.doesNotMatch(source, /\bcn\(/);
  assert.match(source, /^"use client";/);
});

// The line of the field at rest is the role of a field's line, and a status changes it to its
// ink. The letters of a mark and of the words are the muted ink.
test("the line of the group and its words reach their floors in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const ground = role("ground");
    const rest = role(measures.lineRole);
    assert.ok(contrastRatio(rest, ground) >= 3, `${theme} line at rest`);
    for (const status of ["error-ink", "warning-ink", "success-ink"]) {
      assert.ok(
        contrastRatio(role(status), ground) >= 3,
        `${theme} ${status} line`,
      );
    }
    assert.ok(
      contrastRatio(role("muted-ink"), ground) >= 4.5,
      `${theme} words of an add-on`,
    );
  }
});

test("every exported part has an exported type of its props", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\}: ${name}Props\\)`), name);
  }
});

// The fault this names: the place of an add-on was named by default in its variants and again
// in the part. The part needs it for `data-align`, so it is written there alone.
test("the place of an add-on by default is written once, in the part", () => {
  assert.match(partSource("InputGroupAddon"), /align = "inline-start",/);
  assert.doesNotMatch(source, /defaultVariants:\s*\{\s*align:/);
});

// The look of the group is a layer over the look of a field, so it stays inside the file, as
// the layers of the multi-line input, the native select and the select trigger do.
test("the group exports no look: its root is a layer over the look of a field, and the add-on is not its root", () => {
  assert.doesNotMatch(
    source,
    /^export const (?:groupLook|inputGroup\w*Variants)/m,
  );
});
