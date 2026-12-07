import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio } from "../source/color-math.ts";
import { inputGroupMeasures as measures } from "../source/components/input-group-measures.ts";
import { inputMeasures } from "../source/components/input-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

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

// The classes of one size in a block of sizes.
const sizeOf = function sizeOf(block: string, name: string) {
  const [, classes = ""] =
    new RegExp(`${name}:\\s*"([^"]+)"`).exec(block) ?? [];
  return classes;
};

const group = constant("groupLook");
const inputBase = /cva\(\s*"([^"]+)"/.exec(input)?.[1] ?? "";
const [, inputSizes = ""] = /size: \{([^}]+)\}/.exec(input) ?? [];
const [, groupSizes = ""] =
  /const inputGroupSizes = \{([^]+?)\} as const/.exec(source) ?? [];

test("the group has no role of its own and takes its look from inputVariants", () => {
  const part = partSource("InputGroup");
  assert.doesNotMatch(part, /role=/);
  assert.match(part, /data-disabled=/);
  assert.match(part, /inputVariants\(\{ size \}\)/);
  assert.match(part, /size = "default"/);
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

test("the group has the three heights of the button, from the field", () => {
  const heights = ["small", "default", "large"].map((name) =>
    pixelsOf(sizeOf(inputSizes, name), "h"),
  );
  assert.deepEqual(heights, [32, 40, 48]);
  for (const height of heights) {
    assert.equal(height % unit, 0);
  }
  for (const name of ["h-8", "h-10", "h-12"]) {
    assert.ok(button.includes(`${name} `), `the button has ${name}`);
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
  assert.ok(group.includes(`${inside}:outline-offset-3`));
  assert.ok(!group.some((name) => name.includes("input-group-control]:focus")));
  const buttonBase = /cva\(\s*"([^"]+)"/.exec(button)?.[1] ?? "";
  assert.ok(buttonBase.includes("focus-visible:outline-offset-3"));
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

test("a mark is 16 pixels in the small and default group, and 20 in the large one", () => {
  const marks = ["small", "default", "large"].map((name) => {
    const [, steps = ""] =
      /\[--input-group-mark:--spacing\((\d+)\)\]/.exec(
        sizeOf(groupSizes, name),
      ) ?? [];
    return Number(steps) * unit;
  });
  assert.deepEqual(marks, [16, 16, 20]);
  const addon = partSource("InputGroupAddon");
  assert.ok(
    source.includes("[&>svg:not([class*='size-'])]:size-(--input-group-mark)"),
  );
  assert.doesNotMatch(addon, /size-4|size-5/);
});

test("the side room of the group is the padding of the field at every size", () => {
  const padding = ["small", "default", "large"].map((name) => {
    const [, steps = ""] =
      /\[--input-group-padding:--spacing\((\d+)\)\]/.exec(
        sizeOf(groupSizes, name),
      ) ?? [];
    return Number(steps) * unit;
  });
  const fields = ["small", "default", "large"].map((name) =>
    pixelsOf(sizeOf(inputSizes, name), "px"),
  );
  assert.deepEqual(padding, fields);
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
  const sizes = ["small", "default", "large"] as const;
  for (const name of sizes) {
    assert.equal(
      pixelsOf(sizeOf(inputSizes, name), "h"),
      measures.heights[name],
      `${name} height`,
    );
    assert.equal(
      pixelsOf(sizeOf(inputSizes, name), "px"),
      measures.padding[name],
      `${name} padding`,
    );
    const mark = /\[--input-group-mark:--spacing\((\d+)\)\]/.exec(
      sizeOf(groupSizes, name),
    )?.[1];
    assert.equal(Number(mark) * measures.unit, measures.marks[name], name);
    assert.equal(
      measures.buttonHeights[name],
      measures.heights[name] - 2 * measures.buttonInset,
      `${name} button`,
    );
  }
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
  assert.match(source, /inputVariants\(\{ size \}\)/);
  assert.equal(measures.motion, inputMeasures.motion);
  assert.ok(inputBase.split(" ").includes(`duration-${measures.motion}`));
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

test("the input of the group takes the size of the group", () => {
  for (const name of ["InputGroupInput"]) {
    assert.match(partSource(name), /size=\{size\}/, name);
    assert.match(partSource(name), /data-slot="input-group-control"/, name);
  }
});

// The fault this names: the outline of a button stands outside it, and a button of the group
// stands 4 pixels from the line, so its outline crossed the line of the group.
test("a button of the group that has the focus draws its line inside its own edge, in the color of its letters", () => {
  const part = partSource("InputGroupButton");
  assert.ok(part.includes("focus-visible:-outline-offset-2!"));
  assert.ok(part.includes("outline-current!"));
});

test("a button of the group is the Button, 8 pixels shorter than the group", () => {
  const part = partSource("InputGroupButton");
  assert.match(part, /<Button\b/);
  assert.ok(part.includes("rounded-control-in-1!"));
  assert.doesNotMatch(part, /cva\(|rounded-control "/);
  // The group is 32, 40 and 48. The buttons it takes are 24, 32 and 40.
  const [, sizes = ""] =
    /inputGroupButtonSizes = \{([^]+?)\} as const/.exec(source) ?? [];
  const buttonHeights: Record<string, number> = {
    "small": 32,
    "icon-small": 32,
    "default": 40,
    "icon": 40,
  };
  const groupHeights = { small: 32, default: 40, large: 48 };
  for (const [name, height] of Object.entries(groupHeights)) {
    const [, block = ""] =
      new RegExp(`${name}: \\{([^]+?)\\},\\n  [a-z}]`).exec(sizes) ?? [];
    assert.notEqual(block, "", name);
    for (const kind of ["text", "icon"]) {
      const [, buttonSize = "", extra = ""] =
        new RegExp(
          `\\b${kind}: \\{ size: "([a-z-]+)", className: "([^"]*)"`,
        ).exec(block) ?? [];
      const set = /(?:^|\s)(?:h|size)-([\d.]+)/.exec(extra)?.[1];
      const real =
        set === undefined ? buttonHeights[buttonSize] : Number(set) * unit;
      assert.equal(real, height - 2 * unit, `${name} ${kind}`);
    }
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
