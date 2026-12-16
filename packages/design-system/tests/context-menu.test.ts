import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { ContextMenu as ContextMenuPrimitive } from "@base-ui/react/context-menu";
import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

import { contextMenuMeasures as measures } from "../source/components/context-menu-measures.ts";
import { layerClasses } from "../source/components/layer.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";

// The classes of the part, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
const source = read("context-menu.tsx");
const menu = read("menu.tsx");

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The rows of the Menu work inside a context menu because Base UI's context menu does not have
// rows of its own: each of its parts is the part of the Menu, the same object. A row of the Menu
// is therefore a row of the context menu, with the same keys and the same data attributes.
test("the rows of the Menu are the parts of Base UI's context menu, the same objects", () => {
  for (const name of [
    "Portal",
    "Positioner",
    "Popup",
    "Group",
    "GroupLabel",
    "Item",
    "LinkItem",
    "CheckboxItem",
    "CheckboxItemIndicator",
    "RadioGroup",
    "RadioItem",
    "RadioItemIndicator",
    "SubmenuRoot",
    "SubmenuTrigger",
    "Separator",
  ] as const) {
    const fromMenu: unknown = Reflect.get(MenuPrimitive, name);
    const fromContextMenu: unknown = Reflect.get(ContextMenuPrimitive, name);
    assert.ok(fromMenu, `the menu has ${name}`);
    assert.equal(fromContextMenu, fromMenu, name);
  }
});

test("the Menu draws its panel with exactly those parts, so its content works at the pointer", () => {
  for (const name of ["Portal", "Positioner", "Popup"]) {
    assert.match(menu, new RegExp(`MenuPrimitive\\.${name}\\b`), name);
  }
  assert.match(menu, /MenuPrimitive\.SubmenuRoot/);
});

test("the context menu draws only an area that takes a press, and its menu is closed on the server", () => {
  const html = renderToString(
    createElement(
      ContextMenuPrimitive.Root,
      null,
      createElement(ContextMenuPrimitive.Trigger, null, "Area"),
    ),
  );
  assert.match(html, /<div[^>]*>Area<\/div>/);
  // Base UI turns off the callout of a long press on iOS, which the menu replaces.
  assert.match(html, /-webkit-touch-callout:none/);
  assert.doesNotMatch(html, /role="menu"/);
});

test("the content is the Menu's panel, so the panel and its rows keep one set of measures", () => {
  const content = partSource("ContextMenuContent");
  assert.match(content, /<MenuContent\b/);
  assert.equal(measures.row, menuMeasures.row);
  assert.equal(measures.panel, menuMeasures.panel);
  assert.equal(measures.windowRoom, menuMeasures.windowRoom);
  // The panel draws no classes of its own: the Menu's panel is the layer panel.
  assert.doesNotMatch(content, /className/);
  assert.match(menu, /layerClasses\.panel,/);
  assert.ok(layerClasses.panel.split(" ").length > 1);
});

test("the content passes `container` to the portal of the Menu's panel", () => {
  assert.match(menu, /container,/);
  assert.match(menu, /<MenuPrimitive\.Portal container=\{container\}>/);
  assert.match(partSource("ContextMenuContent"), /\.\.\.props/);
});

test("the panel opens at the pointer: its corner on the point, to the right, with no room", () => {
  const content = partSource("ContextMenuContent");
  assert.match(content, /align = "start"/);
  assert.match(content, /side = "right"/);
  assert.match(content, new RegExp(`sideOffset = ${measures.pointerOffset},`));
  assert.match(content, new RegExp(`alignOffset = ${measures.pointerOffset},`));
});

test("the measures keep the long press of Base UI: 500 milliseconds and 10 pixels of move", () => {
  const trigger = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/context-menu/trigger/ContextMenuTrigger.js",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(trigger, new RegExp(`LONG_PRESS_DELAY = ${measures.longPress}`));
  assert.match(
    trigger,
    new RegExp(`moveThreshold = ${measures.longPressMove}`),
  );
});

test("a long press never selects text on a touch screen, and the area shows the focus outline", () => {
  const trigger = partSource("ContextMenuTrigger");
  assert.match(trigger, /pointer-coarse:select-none/);
  assert.ok(trigger.includes("buttonClasses.focus"));
  assert.match(trigger, /className,\s*\)/);
});

test("the part has no size prop and no look of its own for the panel", () => {
  const code = source.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /\bsize\b/);
  assert.doesNotMatch(code, /shadow|backdrop-blur|bg-ground|rounded-/);
});

test("the measures count the exported parts, each with a type of its props", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${name}Props\\b`), name);
    // The context menu itself draws nothing, so it sets no slot.
    if (name === "ContextMenu") {
      assert.doesNotMatch(partSource(name), /data-slot=/);
    } else {
      assert.match(partSource(name), /data-slot="context-menu/, name);
    }
  }
});

test("the area opens its menu with Shift and F10 and with the Menu key, and leaves the keys of a control inside it alone", () => {
  assert.match(
    source,
    /event\.key === "ContextMenu" \|\| \(event\.shiftKey && event\.key === "F10"\)/,
  );
  assert.match(source, /event\.target !== area/);
  assert.match(source, /new MouseEvent\("contextmenu", \{/);
  assert.match(partSource("ContextMenuTrigger"), /openFromKeyboard\(event\)/);
});
