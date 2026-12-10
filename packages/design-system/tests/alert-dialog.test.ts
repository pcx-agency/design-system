import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { AlertDialog as AlertDialogPrimitive } from "@base-ui/react/alert-dialog";
import { Dialog as DialogPrimitive } from "@base-ui/react/dialog";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { alertDialogMeasures as measures } from "../source/components/alert-dialog-measures.ts";
import { dialogMeasures } from "../source/components/dialog-measures.ts";
import { layerClasses } from "../source/components/layer.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the alert dialog, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
const source = read("alert-dialog.tsx");
const button = read("button.tsx");

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

test("the alert dialog exports the nine parts of its brief, and no media piece", () => {
  for (const name of [
    "AlertDialog",
    "AlertDialogTrigger",
    "AlertDialogContent",
    "AlertDialogHeader",
    "AlertDialogTitle",
    "AlertDialogDescription",
    "AlertDialogFooter",
    "AlertDialogAction",
    "AlertDialogCancel",
  ]) {
    assert.match(source, new RegExp(`export const ${name} =`), name);
  }
  assert.equal(
    (source.match(/^export const [A-Z]/gm) ?? []).length,
    measures.parts,
  );
  assert.doesNotMatch(source, /Media/);
});

test("no part of the alert dialog has a size prop", () => {
  assert.doesNotMatch(source, /\bsize\?:/);
});

test("its numbers are the Dialog's, and it takes the surface of the Dialog without retyping it", () => {
  for (const key of [
    "unit",
    "windowRoom",
    "padding",
    "gap",
    "footerGap",
    "footerRoom",
    "motion",
    "rise",
  ] as const) {
    assert.equal(measures[key], dialogMeasures[key], key);
  }
  // A question is short: it keeps the default width of the Dialog, 448 pixels, and takes no
  // `width` prop.
  assert.equal(measures.width, dialogMeasures.widths.default);
  assert.equal(measures.width, 448);
  assert.match(
    partSource("AlertDialogContent"),
    /classesForDialog\.widths\.default/,
  );
  assert.doesNotMatch(source, /width\?:|widths\[/);
  assert.match(
    source,
    /import \{ classesForDialog \} from "\.\/dialog-classes\.ts";\nimport \{ DialogModality \} from "\.\/dialog\.tsx"/,
  );
  assert.match(source, /useContext\(DialogModality\)/);
  assert.match(partSource("AlertDialogContent"), /classesForDialog\.popup/);
  assert.match(partSource("AlertDialogContent"), /classesForDialog\.motion/);
  assert.match(partSource("AlertDialogContent"), /layerClasses\.surface/);
  assert.match(partSource("AlertDialogContent"), /layerClasses\.scrim/);
  // None of the classes of the Dialog is typed again.
  assert.doesNotMatch(source, /fixed inset-0|max-w-md|translate-y/);
});

test("the head, the name, the words and the actions are the layers'", () => {
  assert.match(partSource("AlertDialogHeader"), /layerClasses\.header/);
  assert.match(partSource("AlertDialogTitle"), /layerClasses\.title/);
  assert.match(
    partSource("AlertDialogDescription"),
    /layerClasses\.description/,
  );
  assert.match(partSource("AlertDialogFooter"), /layerClasses\.footer/);
  // The room above the actions is the Dialog's too.
  assert.match(partSource("AlertDialogFooter"), /classesForDialog\.footer/);
  for (const classes of Object.values(layerClasses)) {
    assert.ok(!source.includes(`"${classes}"`), classes);
  }
});

test("it has no close button: a person must choose", () => {
  assert.doesNotMatch(source, /IconClose|hasCloseButton|closeLabel/);
  assert.doesNotMatch(source, /layerClasses\.close/);
});

test("the footer stacks the main action on top on a phone, and puts it last from the phone width", () => {
  assert.match(layerClasses.footer, /(?:^| )flex-col-reverse(?: |$)/);
  assert.match(layerClasses.footer, /(?:^| )phone:flex-row(?: |$)/);
  assert.match(layerClasses.footer, /(?:^| )phone:justify-end(?: |$)/);
  assert.equal(measures.rowFrom, 641);
  assert.equal(
    measures.rowFrom,
    (layout.breakpoints.find((step) => step.key === "phone")?.upTo ?? 0) + 1,
  );
  assert.doesNotMatch(read("alert-dialog-measures.ts"), /rowFrom: \d/);
  const theme = readFileSync(
    new URL("../generated/theme.css", import.meta.url),
    "utf8",
  );
  assert.match(theme, new RegExp(`--breakpoint-phone: ${measures.rowFrom}px;`));
});

test("the cancel is a ghost Button in the ink, through Base UI's close piece", () => {
  const cancel = partSource("AlertDialogCancel");
  assert.match(cancel, /AlertDialogPrimitive\.Close/);
  // No fill and no line, so the action beside it is the one button that stands out.
  assert.match(cancel, /<Button variant="ghost" color="ink"/);
});

test("the action is a Button through the same close piece, so it closes the dialog, and takes color and variant", () => {
  const action = partSource("AlertDialogAction");
  assert.match(action, /AlertDialogPrimitive\.Close/);
  assert.match(action, /<Button color=\{color\} variant=\{variant\}/);
  assert.match(source, /Pick<ButtonProps, "color" \| "variant">/);
});

test("the comment says how a caller keeps the dialog open while work runs", () => {
  assert.match(source, /hold `open` yourself and use a plain `Button`/);
});

test("the first focus is the first thing a person can reach, so the cancel stands first in the markup", () => {
  // Base UI's default first focus is the first tabbable element of the popup.
  const popup = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/dialog/popup/DialogPopup.js",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(
    popup,
    /createDefaultInitialFocus\)\(store\.context\.popupRef\)/,
  );
  // The comment of the content tells a caller to put the cancel first, and the examples of the
  // guidelines do.
  assert.match(
    source,
    /Put the\s+\/\/ `AlertDialogCancel` first in the markup/,
  );
  for (const name of [
    "alert-dialog-confirmation.tsx",
    "alert-dialog-delete.tsx",
    "alert-dialog-in-use.tsx",
    "alert-dialog-held.tsx",
  ]) {
    const example = readFileSync(
      new URL(`../../../apps/guidelines/components/${name}`, import.meta.url),
      "utf8",
    );
    const cancel = example.indexOf("<AlertDialogCancel");
    const action = example.indexOf("<AlertDialogAction");
    assert.notEqual(cancel, -1, name);
    assert.notEqual(action, -1, name);
    assert.ok(cancel < action, name);
  }
});

test("the alert dialog says it is modal to its content, so a Dialog that is not modal around it draws a scrim", () => {
  assert.match(partSource("AlertDialog"), /<DialogModality value>/);
});

test("the pieces of Base UI's alert dialog are the dialog's own objects", () => {
  const pairs = [
    ["Portal", AlertDialogPrimitive.Portal, DialogPrimitive.Portal],
    ["Backdrop", AlertDialogPrimitive.Backdrop, DialogPrimitive.Backdrop],
    ["Popup", AlertDialogPrimitive.Popup, DialogPrimitive.Popup],
    ["Title", AlertDialogPrimitive.Title, DialogPrimitive.Title],
    [
      "Description",
      AlertDialogPrimitive.Description,
      DialogPrimitive.Description,
    ],
    ["Close", AlertDialogPrimitive.Close, DialogPrimitive.Close],
  ] as const;
  for (const [name, alert, plain] of pairs) {
    assert.equal(alert, plain, name);
  }
});

test("the design system's button that deletes is Digital Pink, and its letters reach AA, in both themes", () => {
  assert.match(button, /--button-fill:var\(--role-digital-pink-fill\)/);
  for (const theme of themes) {
    const document = themeDocument(theme);
    const hex = (role: string) => resolveColor(document, `role.${role}`).hex;
    for (const field of ["digital-pink-fill", "digital-pink-fill-strong"]) {
      const ratio = contrastRatio(hex("digital-pink-fill-ink"), hex(field));
      assert.ok(ratio >= 4.5, `${theme} ${field}: ${ratio.toFixed(2)}`);
    }
    // The cancel is the ink on the ground, and the words are the muted ink on the ground.
    for (const role of ["ink", "muted-ink"]) {
      const ratio = contrastRatio(hex(role), hex("ground"));
      assert.ok(ratio >= 4.5, `${theme} ${role}: ${ratio.toFixed(2)}`);
    }
  }
});

test("Base UI forces the alert dialog modal and keeps a press outside from closing it", () => {
  const code = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/dialog/root/useRenderDialogRoot.js",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(code, /const modal = isAlertDialog \? true : modalProp;/);
  assert.match(code, /const disablePointerDismissal = isAlertDialog \|\|/);
  assert.match(code, /'alertdialog'/);
  // The Dialog is the part the alert dialog shares its surface with.
  assert.match(read("dialog-classes.ts"), /export const classesForDialog/);
});
