import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { contrastRatio } from "../source/color-math.ts";
import { buttonMeasures } from "../source/components/button-measures.ts";
import { inputMeasures } from "../source/components/input-measures.ts";
import { oneTimeCodeMeasures as measures } from "../source/components/one-time-code-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The part was written against Base UI 1.9.0, whose one-time code field it stands on. The
// classes are read from the source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/one-time-code.tsx", import.meta.url),
  "utf8",
);
// The classes of a character stand in a file of their own, with no "use client", so a server
// can use them.
const codeClasses = readFileSync(
  new URL("../source/components/one-time-code-classes.ts", import.meta.url),
  "utf8",
);
const base = new URL(
  "../node_modules/@base-ui/react/otp-field/",
  import.meta.url,
);
const baseInput = readFileSync(
  new URL("input/OTPFieldInput.mjs", base),
  "utf8",
);
const baseRoot = readFileSync(new URL("root/OTPFieldRoot.mjs", base), "utf8");
const baseText = readFileSync(new URL("utils/otp.mjs", base), "utf8");

// The classes every character shares: the part has one height and no size.
const [, shared = ""] =
  /export const oneTimeCodeClasses =\s*"([^"]+)"/.exec(codeClasses) ?? [];
const classes = shared.split(" ");

// The classes of the focus of the code, which the root takes.
const [, focusText = ""] =
  /const oneTimeCodeFocus =\s*"([^"]+)"/.exec(source) ?? [];
const focusClasses = focusText.split(" ");

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

test("the part exports the four pieces a page names, and their types", () => {
  for (const name of [
    "OneTimeCode",
    "OneTimeCodeGroup",
    "OneTimeCodeInput",
    "OneTimeCodeSeparator",
  ]) {
    assert.match(source, new RegExp(`export const ${name} = function ${name}`));
    assert.match(source, new RegExp(`export type ${name}Props\\b`));
    assert.match(partSource(name), /data-slot="one-time-code[a-z-]*"/);
  }
  const pieces = source.match(/^export const [A-Z]\w+ = function /gm) ?? [];
  assert.equal(pieces.length, measures.parts);
});

test("no name of the part has a letter that ends high before a capital", () => {
  assert.doesNotMatch(source, /\b\w*[dfhlkb][A-Z]\w*\b(?=\s*=\s*function)/);
});

test("a character has one height, the Input's, and is as wide as it is tall", () => {
  assert.equal(measures.height, inputMeasures.height);
  assert.equal(measures.height, buttonMeasures.heights.default);
  assert.ok(!("heights" in measures));
  // One class sets both sides, so the two never part.
  assert.ok(classes.includes(`size-${measures.height / measures.unit}`));
  assert.ok(!classes.some((name) => /^(?:h|w|min-w|min-h)-/.test(name)));
  // The Input gives the same height to a field of one line.
  assert.match(
    readFileSync(
      new URL("../source/components/input.tsx", import.meta.url),
      "utf8",
    ),
    new RegExp(`"h-${measures.height / measures.unit} `),
  );
});

test("the part takes no size: no prop, no type, no data attribute, no variant", () => {
  assert.doesNotMatch(
    source,
    /OneTimeCodeSize|data-size|size\?:|cva|defaultVariants/,
  );
  // The `size` of HTML, a width in characters, stays out of the props of a character.
  assert.match(source, /"className" \| "size"/);
});

test("a character takes the look of the Input and never retypes it", () => {
  assert.match(source, /import \{ inputVariants \} from "\.\/input\.tsx"/);
  assert.match(partSource("OneTimeCodeInput"), /inputVariants\(\)/);
  for (const typed of [
    "border-field-line",
    "border-error-ink",
    "outline-focus",
    "line-strong",
    "data-disabled",
    "text-body",
  ]) {
    assert.ok(!shared.includes(typed), typed);
  }
  for (const typed of ["border-", "data-disabled", "text-body"]) {
    assert.ok(!focusClasses.join(" ").includes(typed), typed);
  }
  assert.equal(measures.lineRole, inputMeasures.lineRole);
  assert.equal(measures.line, inputMeasures.line);
});

test("the characters of a group share their lines, and only its two ends are round", () => {
  assert.equal(measures.line, 1);
  for (const name of [
    "rounded-none",
    "px-0",
    "not-first:-ms-px",
    "first:rounded-control",
    "first:rounded-e-none",
    "last:rounded-control",
    "last:rounded-s-none",
  ]) {
    assert.ok(classes.includes(name), name);
  }
  // Each end takes the whole corner class and gives up its inner side: none takes a class for
  // one side.
  assert.ok(!classes.includes("rounded-s-control"));
  assert.ok(!classes.includes("rounded-e-control"));
  // The step back is one hairline, so two neighbors draw one line.
  assert.ok(measures.line === 1 && classes.includes("not-first:-ms-px"));
});

test("the focus outline of the button stands around the whole code, never on one character", () => {
  const button = readFileSync(
    new URL("../source/components/button-classes.ts", import.meta.url),
    "utf8",
  );
  const [, buttonFocus = ""] = /focus:\s*"([^"]+)"/.exec(button) ?? [];
  // The outline of the button: its color at all times, its line and offset while a character
  // inside has the focus.
  const within = "has-[[data-slot=one-time-code-input]:focus-visible]:";
  for (const name of buttonFocus.split(" ")) {
    const piece = name.replace(/^focus-visible:/, within);
    assert.ok(focusClasses.includes(piece), piece);
  }
  // The root takes the corner of the control, so the outline follows the round ends.
  const root = partSource("OneTimeCode");
  assert.match(root, /oneTimeCodeFocus,\s*"[^"]*\brounded-control\b/);
  // Each character gives up the outline the Input would draw on it, and stands in no layer.
  assert.ok(
    focusClasses.includes(
      "[&_[data-slot=one-time-code-input]:focus-visible]:outline-none",
    ),
  );
  assert.ok(
    !classes.some((name) => /^(?:focus-visible:)?z-|^relative$/.test(name)),
  );
  assert.match(partSource("OneTimeCodeGroup"), /"isolate flex[ "]/);
});

test("the character under the keyboard shows a quiet field of the focus color, never a second outline", () => {
  const mark = `bg-focus/${measures.mark}`;
  assert.ok(classes.includes(`focus-visible:${mark}`));
  assert.match(
    codeClasses,
    new RegExp(`export const oneTimeCodeCurrent = "${mark}";`),
  );
  assert.ok(
    !classes.some((name) => /outline-(?!none)|border-focus/.test(name)),
  );
  assert.ok(measures.mark > 0 && measures.mark <= 20);
});

test("the character is the code font, centered, in digits of one width, at the size of running text", () => {
  for (const name of ["text-center", "font-mono", "tabular-nums"]) {
    assert.ok(classes.includes(name), name);
  }
  // Under 16 pixels a phone zooms the page when the field is pressed, so the size is the
  // Input's `text-body` and the part sets no size of letters of its own.
  assert.ok(!classes.some((name) => /^text-(?!center)/.test(name)));
});

test("the separator is a line of 8 pixels, in the quiet line, with round ends, hidden from a screen reader", () => {
  const separator = partSource("OneTimeCodeSeparator");
  const [, classText = ""] =
    /"(h-\(--line-hairline\) w-2[^"]*)"/.exec(separator) ?? [];
  const names = classText.split(" ");
  assert.equal(2 * measures.unit, measures.separator);
  assert.ok(names.includes("w-2"));
  // The thickness is the hairline of the tokens, as every line reads it, never a typed pixel.
  assert.ok(names.includes("h-(--line-hairline)"));
  assert.doesNotMatch(separator, /\b(h|w)-px\b/);
  assert.ok(names.includes("shrink-0"));
  assert.ok(names.includes("rounded-pill"));
  assert.ok(names.includes(`bg-${measures.lineRole}`));
  assert.match(separator, /aria-hidden="true"/);
  assert.doesNotMatch(separator, /role=/);
});

test("the room between groups and separators is 8 pixels", () => {
  const root = partSource("OneTimeCode");
  assert.match(
    root,
    /"flex w-fit max-w-full items-center gap-2 rounded-control"/,
  );
  assert.equal(2 * measures.unit, measures.gap);
  assert.equal(measures.gap, measures.separator);
});

test("every character after the first is named by the part, and the first by the label of the field", () => {
  const input = partSource("OneTimeCodeInput");
  assert.match(
    input,
    /aria-label=\{[\s\S]*index === 0 \? undefined : `Character \$\{index \+ 1\} of \$\{length\}`/,
  );
  // The place of a character is a prop a caller can't leave out.
  assert.match(source, /^\s+index: number;/m);
  // Base UI warns about a name on the first character, and uses the label there.
  assert.match(
    baseInput,
    /slotAriaLabel == null \|\| inputRef\.current\?\.labels\?\.length/,
  );
  assert.match(
    baseInput,
    /const ariaLabel = index === 0 \? undefined : slotAriaLabel/,
  );
});

test("an error is read from aria-invalid and data-invalid, from a field and from a caller", () => {
  const input = partSource("OneTimeCodeInput");
  // Base UI sets both on a character inside a field, and the Input's classes read both.
  assert.match(
    baseInput,
    /'aria-invalid': !disabled && invalid \? true : undefined/,
  );
  assert.match(source, /ariaInvalid === true \|\| ariaInvalid === "true"/);
  assert.match(input, /"aria-invalid": true/);
  // The part writes no look of an error itself: the Input's holds for both attributes.
  assert.ok(!source.replace(/^\s*\/\/.*$/gm, "").includes("invalid:"));
});

test("a character that can't be used takes the look of the Input, which is the button's", () => {
  // Base UI writes `data-disabled` on the root and on every character.
  const attributes = readFileSync(
    new URL("input/OTPFieldInputDataAttributes.mjs", base),
    "utf8",
  );
  assert.match(attributes, /'data-disabled'/);
  assert.match(attributes, /'data-invalid'/);
  assert.match(attributes, /'data-filled'/);
});

test("the colors move over 140 milliseconds and stand still with reduced motion", () => {
  assert.equal(measures.motion, inputMeasures.motion);
  assert.ok(classes.includes("motion-reduce:transition-none"));
});

// The letters are the ink on the ground, and each line is found against it: the line at rest
// is Slate, and the line of an error is the ink of an error. The separator is only decoration
// and a screen reader passes it by, so no ratio is held for it.
test("the letters reach 4.5 to one and the lines three to one against the ground, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const letters = contrastRatio(
      resolveColor(document, "role.ink").hex,
      ground,
    );
    assert.ok(letters >= measures.letterContrast, `${theme}: ${letters}`);
    for (const role of [measures.lineRole, "error-ink"]) {
      const line = contrastRatio(
        resolveColor(document, `role.${role}`).hex,
        ground,
      );
      assert.ok(line >= measures.lineContrast, `${theme} ${role}: ${line}`);
    }
  }
});

test("Base UI 1.9.0 spreads a pasted or offered code over the characters, as the page says", () => {
  const { version } = JSON.parse(
    readFileSync(
      new URL("../node_modules/@base-ui/react/package.json", import.meta.url),
      "utf8",
    ),
  ) as { version: string };
  assert.equal(version, "1.9.0");
  // The first character takes the whole code and the hint of a phone for a code.
  assert.match(baseInput, /maxLength: index === 0 \? length : undefined/);
  assert.match(baseInput, /autoComplete: index === 0 \? autoComplete : 'off'/);
  assert.match(baseRoot, /autoComplete = 'one-time-code'/);
  // A paste is read as plain text, cleaned, and set from the character that has the focus.
  assert.match(baseInput, /getData\('text\/plain'\)/);
  assert.match(
    baseInput,
    /commitValue\(rawValue, REASONS\.inputPaste, event\)/,
  );
  assert.match(baseText, /replace\(\/\\s\/g, ''\)/);
  assert.match(baseText, /const prefix = currentValue\.slice\(0, index\)/);
  // Whitespace and any character the type refuses fall away, and the rest is cut to length.
  assert.match(baseText, /regexp: \/\[\^\\d\]\/g/);
  assert.match(baseText, /normalizedCharacters\.slice\(0, maxLength\)/);
  // One tab stop, and a press on a character beyond the first empty one lands on that one.
  assert.match(baseInput, /tabIndex: activeIndex === index \? 0 : -1/);
  assert.match(baseRoot, /index > valueRef\.current\.length/);
});

test("the keys are the ones the page lists", () => {
  for (const key of [
    "previousKey",
    "nextKey",
    "'Home'",
    "'ArrowUp'",
    "'End'",
    "'ArrowDown'",
    "'Backspace'",
    "'Delete'",
  ]) {
    assert.ok(baseInput.includes(key), key);
  }
  assert.match(baseInput, /hasBoundaryModifier/);
});

test("the classes of a character stand in a file a server can use, and the part reads them there", () => {
  assert.doesNotMatch(codeClasses, /^"use client"/m);
  assert.doesNotMatch(
    source,
    /^export const oneTimeCode(?:Classes|Current)\b/m,
  );
  assert.match(
    source,
    /import \{ oneTimeCodeClasses \} from "\.\/one-time-code-classes\.ts";/,
  );
});

test("on a touch screen a character takes a press 44 pixels high and keeps its width", () => {
  assert.equal(measures.touch, buttonMeasures.touch);
  // The group reaches half the difference above and below its characters, and its margins take
  // the same room back, so nothing moves.
  const room = (measures.touch - measures.height) / 2 / measures.unit;
  const group = partSource("OneTimeCodeGroup");
  assert.ok(
    group.includes(`pointer-coarse:py-${room}`),
    "the room of the group",
  );
  assert.ok(
    group.includes(`pointer-coarse:-my-${room}`),
    "the margin of the group",
  );
  assert.doesNotMatch(group, /pointer-coarse:-?(?:px|mx|p|m)-/);
  // A press on that room goes to the character over it, as Base UI does with a press on the
  // character, and only a press on the group itself does. The click hands it on, so a phone
  // sends the press, and the mouse down keeps the focus in the code.
  assert.match(group, /onClick=\{pressCharacter\}/);
  assert.match(group, /onMouseDown=\{keepFocus\}/);
  assert.match(group, /event\.target !== event\.currentTarget/);
  assert.match(group, /event\.target === event\.currentTarget/);
  assert.match(
    group,
    /event\.clientX >= box\.left && event\.clientX < box\.right/,
  );
  assert.match(group, /character\.focus\(\);\s*character\.select\(\);/);
  assert.match(baseRoot, /target\?\.focus\(\);\s*target\?\.select\(\);/);
  assert.match(baseInput, /onMouseDown\(event\)/);
  // The character itself grows in no direction: two neighbors share a line.
  assert.ok(!classes.some((name) => name.startsWith("pointer-coarse:")));
});
