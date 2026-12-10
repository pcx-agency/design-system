import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { typography } from "../generated/typography.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { layerClasses } from "../source/components/layer.ts";
import { toastMeasures as measures } from "../source/components/toast-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes and props of the toast, read from its source: a test can't run the component
// itself. Comments are cut away, so a note about a rule is not a breach.
const read = function read(url: URL): string {
  return readFileSync(url, "utf8");
};
const source = read(new URL("../source/components/toast.tsx", import.meta.url));
const code = source.replace(/^\s*\/\/.*$/gm, "");
const css = read(new URL("../source/components.css", import.meta.url));

// Sonner as it is installed: its code holds its own look, which it puts in the page.
const sonner = read(new URL(import.meta.resolve("sonner")));

// The text of a key of the pieces, as one string of classes.
const pieceOf = function pieceOf(name: string): string {
  const pieces = code.slice(code.indexOf("const pieces = {"));
  const start = pieces.indexOf(`\n  ${name}: `);
  assert.notEqual(start, -1, name);
  const rest = pieces.slice(start + 1);
  const end = rest.search(/\n {2}\w+: |\n\};/);
  return rest.slice(0, end);
};

const step = function step(pixels: number): number {
  return pixels / measures.unit;
};

test("Sonner draws the stack, and its own look is off, so every class is the system's", () => {
  assert.match(code, /from "sonner"/);
  assert.match(
    code,
    /toastOptions=\{\{ unstyled: true, classNames: pieces \}\}/,
  );
  assert.match(code, /position="bottom-right"/);
  assert.match(code, /gap=\{measures\.stack\}/);
  assert.match(code, /expand=\{isExpanded \|\| hasKeyboard\}/);
  assert.match(code, /closeButton=\{false\}/);
  assert.doesNotMatch(code, /\bshadow-|gradient|#[0-9a-f]{3,6}\b|\bcn\(/i);
});

test("the measures hold the toast: the panel of the Menu, its padding, its tile and its width", () => {
  const toast = pieceOf("toast");
  assert.match(toast, /layerClasses\.panel/);
  assert.match(toast, /bg-ground backdrop-blur-none/);
  for (const name of [
    `p-${step(measures.padding)}`,
    `ps-${step(measures.padding + measures.tile + measures.tileGap)}`,
    `gap-${step(measures.gap)}`,
    "w-(--width)",
  ]) {
    assert.ok(toast.includes(name), name);
  }
  assert.match(code, new RegExp(`size-${step(measures.tile)} items-center`));
  assert.match(
    pieceOf("icon"),
    new RegExp(`start-${step(measures.padding)} top-${step(measures.padding)}`),
  );
  // The tile is the one the Alert shares, and the numbers of the page are the ones it draws.
  const shared = read(
    new URL("../source/components/status-tile.tsx", import.meta.url),
  );
  assert.ok(shared.includes(`flex size-${step(measures.tile)} shrink-0`));
  assert.ok(
    shared.includes(`const classesInTile = "size-${step(measures.mark)}";`),
  );
  // The words are at least as tall as the tile, so a title alone is centered on it.
  assert.match(
    pieceOf("content"),
    new RegExp(`min-h-${step(measures.tile)} min-w-0 flex-col justify-center`),
  );
  // The words keep clear of the close button, the title and the description alike, so it stands
  // in a column of its own: the nearest word ends 16 pixels before the cross.
  assert.match(
    pieceOf("content"),
    new RegExp(` pe-${String(step(measures.closeRoom))}"`),
  );
  assert.doesNotMatch(pieceOf("title"), /\bpe-/);
  assert.doesNotMatch(pieceOf("description"), /\bpe-/);
  assert.equal(
    measures.padding +
      measures.closeRoom -
      (measures.closeInset + (measures.close + measures.cross) / 2),
    16,
  );
  assert.match(
    code,
    /const width = `min\(\$\{String\(measures\.width\)\}px, 100%\)`/,
  );
  assert.match(
    code,
    /bottom: `calc\(\$\{String\(measures\.edge\)\}px \+ env\(safe-area-inset-bottom\)\)`/,
  );
});

// The tile stands on the middle of the first line of the title, with a description or without
// one, as the Alert's does: the title takes room above and below its line, so the line box is
// as tall as the tile, and both start on the padding of the toast.
test("the first line of the title is as tall as the tile and stands on its middle", () => {
  const body = typography.styles.find((style) => style.key === "body");
  const line = body?.lineHeightPixels ?? 0;
  assert.ok(pieceOf("title").includes("text-body"));
  const room = (measures.tile - line) / 2;
  assert.equal(room, 1);
  assert.match(pieceOf("title"), /"py-px /);
  assert.doesNotMatch(pieceOf("description"), /\bp[ty]?-/);
  assert.doesNotMatch(pieceOf("content"), /\bp[ty]-/);
});

test("the words take the roles of the theme: the title in ink, the description muted", () => {
  assert.match(pieceOf("title"), /text-body font-bold text-ink/);
  assert.match(pieceOf("description"), /text-small text-pretty text-muted-ink/);
  assert.match(code, /theme="light"/);
});

test("in the closed stack, the toasts behind the front one show only their edge", () => {
  assert.match(
    pieceOf("toast"),
    /data-\[expanded=false\]:data-\[front=false\]:\*:opacity-0/,
  );
});

test("a toast is a stop of the keyboard with the focus outline of the button", () => {
  assert.match(pieceOf("toast"), /buttonClasses\.focus/);
  assert.match(pieceOf("toast"), /outline-solid outline-0/);
  assert.match(
    css,
    /\[data-sonner-toaster\] \[data-sonner-toast\] \{\s*outline: revert-layer;/,
  );
  assert.match(
    code,
    /focus-visible:\*:outline-\(length:--line-strong\) focus-visible:\*:outline-offset-focus/,
  );
});

test("a toast shows its status in the tile the Alert shares, never by color alone", () => {
  for (const [sonnerName, status] of [
    ["info", "note"],
    ["success", "success"],
    ["warning", "warning"],
    ["error", "error"],
  ]) {
    assert.match(
      code,
      new RegExp(`${sonnerName}: <StatusTile status="${status}" />`),
    );
  }
  assert.doesNotMatch(code, /\bbg-(?:error|warning|success|note)/);
});

test("a toast under way takes the tile of work under way, with the spinner", () => {
  assert.match(code, /loading: <WaitingTile \/>/);
});

test("the action is the small button of the ink in the outline look, and the close is the layers'", () => {
  assert.match(
    pieceOf("actionButton"),
    /buttonVariants\(\{\s*variant: "outline",\s*color: "ink",\s*size: "small",\s*\}\)/,
  );
  assert.match(pieceOf("closeButton"), /buttonVariants\(closeButtonLook\)/);
  // The close button stands where the close button of every layer stands: 12 pixels in from the
  // top and from the end, so its cross stands on the padding of the toast.
  assert.match(pieceOf("closeButton"), /layerClasses\.close\)/);
  assert.equal(
    layerClasses.close,
    `absolute end-${String(step(measures.closeInset))} top-${String(step(measures.closeInset))}`,
  );
  assert.equal(
    measures.closeInset + (measures.close - measures.cross) / 2,
    measures.padding,
  );
  // The button ends above the description, which starts under the first line of the title.
  assert.ok(
    measures.closeInset + measures.close < measures.padding + measures.tile,
  );
  assert.match(code, /className=\{buttons\.closeButton\}[^]*?<IconClose \/>/);
});

test("a toast with an action never closes on its own, unless the caller sets the time", () => {
  assert.match(
    code,
    /options\.action !== undefined && options\.duration === undefined/,
  );
  assert.match(code, /duration: Number\.POSITIVE_INFINITY/);
});

test("the time and the limit are Sonner's, and the toaster changes none of its numbers", () => {
  assert.match(
    sonner,
    new RegExp(`TOAST_LIFETIME = ${String(measures.timeout)}`),
  );
  assert.match(
    sonner,
    new RegExp(`VISIBLE_TOASTS_AMOUNT = ${String(measures.limit)}`),
  );
  assert.doesNotMatch(code, /visibleToasts|duration=\{|swipeDirections/);
});

test("Sonner stops every motion when the person asks for reduced motion", () => {
  assert.match(
    sonner,
    /prefers-reduced-motion\)\{\.sonner-loading-bar,\[data-sonner-toast\],\[data-sonner-toast\]>\*\{transition:none!important;animation:none!important\}/,
  );
});

test("the region is named, F6 opens it, and Escape closes the toast in focus", () => {
  assert.match(code, /label = "Notifications"/);
  assert.match(code, /const hotkey = \["F6"\]/);
  assert.match(code, /hotkey=\{isSecond \? \[\] : hotkey\}/);
  assert.match(code, /event\.key === "Escape" && !event\.repeat/);
  assert.match(code, /\[data-close-button\]"\)\s*\?\.click\(\)/);
});

test("a toast under way has no close button, and Escape leaves it, as in Sonner", () => {
  assert.match(sonner, /closeButton && !toast\.jsx && toastType !== 'loading'/);
  assert.match(
    code,
    /\.closest\('\[data-sonner-toast\]:not\(\[data-type="loading"\]\)'\)/,
  );
  assert.match(
    css,
    /\[data-sonner-toast\]\[data-type="loading"\] \[data-close-button\] \{\s*display: none;/,
  );
});

// The order a screen reader reads a toast in, and Tab moves through it in, is the order of its
// elements. Sonner draws its close button first, before the title.
test("a screen reader and Tab meet the status and the title, the description, the action, then the close button", () => {
  const close = sonner.indexOf('"data-close-button": true');
  const content = sonner.indexOf('"data-content": ""');
  const action = sonner.indexOf(
    "React.isValidElement(toast.action) ? toast.action",
  );
  assert.ok(
    close !== -1 && close < content && content < action,
    "Sonner's order",
  );
  // So Sonner's close button is off, and the part draws its own after the action, in the place
  // Sonner gives an action of its own, for a toast and for a promise alike.
  assert.match(code, /closeButton=\{false\}/);
  const drawn = code.slice(code.indexOf("const ToastButtons = function"));
  assert.ok(drawn.indexOf("data-action") < drawn.indexOf("data-close-button"));
  assert.equal([...code.matchAll(/action: \(\s*<ToastButtons/g)].length, 2);
  // The close button stays in the top end corner, where it stood.
  assert.match(layerClasses.close, /^absolute end-\d+ top-\d+$/);
  // A press of the action closes the toast as Sonner's does, without `onDismiss`.
  assert.match(code, /if \(!event\.defaultPrevented\) \{\s*close\(true\);/);
  assert.match(code, /if \(!isActed\) \{\s*onDismiss\(closed\);/);
});

test("an error interrupts a screen reader, every other toast waits for a pause, and each is told once", () => {
  // Sonner's region tells every toast at a pause, so the part turns it off and tells them itself.
  assert.match(sonner, /"aria-live": "polite"/);
  assert.match(code, /region\.setAttribute\("aria-live", "off"\)/);
  assert.match(
    code,
    /role="status"\s*aria-live="polite"\s*aria-atomic="false"[^]*?\{linesOf\(lines, false\)\}/,
  );
  assert.match(
    code,
    /role="alert"\s*aria-live="assertive"\s*aria-atomic="false"[^]*?\{linesOf\(lines, true\)\}/,
  );
  assert.match(code, /const isUrgent = item\.dataset\.type === "error"/);
  // Once: a toast is told again only when its words change, and its words leave the line.
  assert.match(code, /told\.get\(item\) === heard/);
  assert.match(code, /told\.set\(item, heard\)/);
  assert.match(code, /\}, measures\.spoken\);/);
  assert.ok(measures.spoken > 0 && measures.spoken < measures.timeout);
});

test("the time stands still while the keyboard is in the toasts, and runs again as it leaves", () => {
  // Sonner holds the time only under the pointer, after F6 and for a toast with no time.
  assert.match(
    sonner,
    /if \(expanded \|\| interacting \|\| isDocumentHidden\) \{\s*pauseTimer\(\);/,
  );
  assert.match(sonner, /toast\.duration === Infinity/);
  // So the part sends each timed toast of the toaster again with no time while the keyboard
  // is in, and with its own time as it leaves.
  assert.match(code, /keepTime\(element, id\)/);
  assert.match(
    code,
    /!isHolding && region\.querySelector\(":focus-visible"\) !== null/,
  );
  assert.match(
    code,
    /held\.set\(each\.id, each\.duration\);\s*resend\(each, Number\.POSITIVE_INFINITY\);/,
  );
  assert.match(code, /resend\(each, duration\);/);
  assert.match(code, /deliver\(each\.title, \{ id: each\.id, duration \}\)/);
  // A toast that comes, or ends its work, while the keyboard is in, is held too.
  assert.match(code, /const observer = new MutationObserver\(hold\)/);
});

test("the stack opens for the keyboard, and the focus never falls to the page as a toast goes", () => {
  assert.match(
    code,
    /setHasKeyboard\(region\.querySelector\(":focus-visible"\) !== null\)/,
  );
  assert.match(code, /attributeFilter: \["data-removed"\]/);
  assert.match(code, /target\.dataset\.removed === "true" &&/);
  assert.match(code, /target\.contains\(document\.activeElement\)/);
  assert.match(code, /\(besideOf\(target\) \?\? origin\)\?\.focus\(\)/);
  assert.match(code, /observer\.disconnect\(\)/);
});

// Sonner gives the focus back to where it came from as soon as it leaves the toasts, by Tab
// too, so a keyboard could never get past a toast that stays. The part keeps where the focus
// came from itself and takes it out of the event before Sonner reads it.
test("Tab goes on past the toasts, and never back to where the focus came from", () => {
  assert.match(
    sonner,
    /lastFocusedElementRef\.current = event\.relatedTarget;/,
  );
  assert.match(sonner, /lastFocusedElementRef\.current\.focus\(/);
  assert.match(
    code,
    /Object\.defineProperty\(event, "relatedTarget", \{ value: null \}\)/,
  );
  assert.match(code, /origin = relatedTarget;\s*hideOrigin\(event\);/);
  assert.match(code, /region\.addEventListener\("focusin", onFocusIn\)/);
});

test("the press targets are the system's: 32 pixels for the close, with the touch box", () => {
  assert.equal(measures.close, 32);
  assert.match(
    read(new URL("../source/components/layer.ts", import.meta.url)),
    /size: "icon-small"/,
  );
});

// The color of a role in a theme, laid on the ground where it is not opaque.
const roleOn = function roleOn(theme: (typeof themes)[number], role: string) {
  const document = themeDocument(theme);
  const ground = resolveColor(document, "role.ground").hex;
  const color = resolveColor(document, `role.${role}`);
  return { ground, hex: mixOnto(color.hex, ground, color.alpha) };
};

test("the words reach AA for letters, and the sign of every tile three to one on the ground, in both themes", () => {
  for (const theme of themes) {
    // A role on the ground of the toast is a word, or the sign of a status or of work under
    // way. The test of the tile holds each sign on the wash of its own tile.
    for (const [role, floor] of [
      ["ink", 4.5],
      ["muted-ink", 4.5],
      ["error-ink", 3],
      ["warning-ink", 3],
      ["success-ink", 3],
      ["note-ink", 3],
      ["electric-blue-ink", 3],
    ] as const) {
      const { ground, hex } = roleOn(theme, role);
      const ratio = contrastRatio(hex, ground);
      assert.ok(ratio >= floor, `${theme} ${role}: ${ratio.toFixed(2)}`);
    }
  }
});

test("the measures count what a caller takes: the toaster and toast", () => {
  const exported = [...code.matchAll(/^export const (\w+) =/gm)].map(
    ([, name = ""]) => name,
  );
  assert.deepEqual(exported, ["toast", "Toaster"]);
  assert.equal(measures.parts, ["Toaster", "toast"].length);
  assert.match(code, /^"use client";/);
  assert.match(code, /data-slot="toaster"/);
});
