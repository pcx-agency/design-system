import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { Menu as MenuPrimitive } from "@base-ui/react/menu";
import { Menubar as MenubarPrimitive } from "@base-ui/react/menubar";
import { createElement } from "react";
import { renderToString } from "react-dom/server";

import { layout } from "../generated/layout.ts";
import { classNames } from "../source/class-names.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { buttonClasses } from "../source/components/button-classes.ts";
import { menuBarMeasures as measures } from "../source/components/menu-bar-measures.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare, writeOutShared } from "./source-classes.ts";

// The classes of the part, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
const source = read("menu-bar.tsx");
const menu = writeOutShared(read("menu.tsx"));

// A file of the installed Base UI, so the keys the page lists are held to the code that
// answers them.
const baseUi = function baseUi(name: string) {
  return readFileSync(
    new URL(`../node_modules/@base-ui/react/${name}`, import.meta.url),
    "utf8",
  );
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The classes of the trigger: a `classNames` call of strings and the Button's classes.
const trigger = (function triggerClassList() {
  const start = source.indexOf("const classesForTrigger =");
  assert.notEqual(start, -1);
  const statement = source
    .slice(start, source.indexOf(";\n", start))
    .replace(
      /buttonClasses\.(touch|focus|disabled)/g,
      (_, key: keyof typeof buttonClasses) => `"${buttonClasses[key]}"`,
    );
  return [...statement.matchAll(/"([^"]+)"/g)]
    .map(([, found = ""]) => found)
    .join(" ")
    .split(" ");
})();

// The pixels a class of the unit of space draws, such as 40 for `h-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const parts = ["MenuBar", "MenuBarTrigger", "MenuBarContent"];

test("the menu bar exports its three parts, each with the type of its props and a slot", () => {
  const exported = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.deepEqual(exported, parts);
  assert.equal(exported.length, measures.parts);
  for (const name of parts) {
    assert.match(source, new RegExp(`^export type ${name}Props\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${name}Props\\b`), name);
    const slot = name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
    assert.match(partSource(name), new RegExp(`data-slot="${slot}"`), name);
  }
});

// The Menu draws Base UI's own menu root, trigger and panel, which take the menu bar from their
// context. So the Menu works inside the bar unchanged, with no part of its own in between.
test("the Menu works inside the bar unchanged: it draws Base UI's own root, and the bar fills it", () => {
  assert.match(menu, /<MenuPrimitive\.Root \{\.\.\.props\} \/>/);
  const html = renderToString(
    createElement(
      MenubarPrimitive,
      { "aria-label": "Project" },
      createElement(
        MenuPrimitive.Root,
        null,
        createElement(MenuPrimitive.Trigger, null, "File"),
      ),
      createElement(
        MenuPrimitive.Root,
        null,
        createElement(MenuPrimitive.Trigger, null, "Edit"),
      ),
    ),
  );
  assert.match(html, /role="menubar"/);
  assert.match(html, /aria-label="Project"/);
  assert.match(html, /aria-orientation="horizontal"/);
  // A trigger takes the role of a menu item inside the bar, and says it opens a menu.
  assert.equal(html.match(/role="menuitem"/g)?.length, 2);
  assert.equal(html.match(/aria-haspopup="menu"/g)?.length, 2);
  // Both menus are closed on the server.
  assert.doesNotMatch(html, /role="menu"/);
});

test("the bar has a name from its label, no frame and no fill, and a gap of the measured size", () => {
  const bar = partSource("MenuBar").split("const classesForTrigger")[0] ?? "";
  assert.match(source, /label: string/);
  assert.equal(bar.match(/aria-label=\{label\}/g)?.length, 1);
  const classes = bar.split(/[\s"]+/);
  assert.equal(pixelsOf(classes, "gap"), measures.gap);
  assert.ok(classes.includes("flex-wrap"));
  assert.doesNotMatch(bar, /\bborder|\bbg-|\brounded|\bp[xy]?-\d/);
  assert.doesNotMatch(bar, /overflow-x-(?:auto|scroll)/);
});

test("the measures hold a trigger: height, padding, the small semi-bold ink and the wash", () => {
  assert.equal(pixelsOf(trigger, "h"), measures.trigger.height);
  assert.equal(pixelsOf(trigger, "px"), measures.trigger.padding);
  for (const name of ["text-small", "font-semi-bold", "text-ink"]) {
    assert.ok(trigger.includes(name), name);
  }
  assert.ok(trigger.includes(`hover:bg-ink/${keyForShare(measures.wash)}`));
  assert.ok(
    trigger.includes(`data-popup-open:bg-ink/${keyForShare(measures.wash)}`),
  );
  assert.ok(trigger.includes("rounded-control"));
});

test("a trigger takes a press of 44 pixels on a touch screen, and the focus and disabled look of the Button", () => {
  const size = measures.touch / measures.unit;
  assert.ok(trigger.includes(`pointer-coarse:after:min-h-${size}`));
  assert.ok(trigger.includes(`pointer-coarse:after:min-w-${size}`));
  for (const key of ["touch", "focus", "disabled"] as const) {
    assert.ok(source.includes(`buttonClasses.${key}`), key);
    assert.ok(!source.includes(buttonClasses[key]), key);
  }
  assert.ok(trigger.includes("outline-focus"));
});

test("a trigger changes its color in the time of the motion, and with reduced motion it jumps", () => {
  assert.ok(trigger.includes("transition-colors"));
  assert.ok(trigger.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(trigger.includes("motion-reduce:transition-none"));
  assert.doesNotMatch(source, /\bscale-|\banimate-|zoom-in|fade-in|slide-in/);
});

test("the open state is the data attribute Base UI writes on a trigger", () => {
  assert.match(
    baseUi("utils/popupStateMapping.js"),
    /popupOpen|data-popup-open/,
  );
  assert.ok(
    baseUi("menu/trigger/MenuTriggerDataAttributes.js").includes("popupOpen"),
  );
});

test("the content is the Menu's panel: under its trigger, lined up with its start, 8 pixels away", () => {
  const content = partSource("MenuBarContent");
  assert.match(content, /<MenuContent\b/);
  assert.match(content, /align = "start"/);
  assert.match(content, /side = "bottom"/);
  assert.match(content, new RegExp(`sideOffset = ${measures.offset},`));
  assert.match(content, new RegExp(`alignOffset = ${measures.alignOffset},`));
  assert.match(content, /\.\.\.props/);
  assert.equal(measures.offset, menuMeasures.panel.offset);
  assert.equal(measures.panel, menuMeasures.panel);
  assert.equal(measures.row, menuMeasures.row);
  assert.equal(measures.icon, menuMeasures.icon);
  assert.equal(measures.windowRoom, menuMeasures.windowRoom);
  assert.equal(measures.motion, menuMeasures.motion);
  // The panel and its motion are the Menu's, so none of its classes is typed here.
  assert.doesNotMatch(content, /className/);
  assert.doesNotMatch(source, /backdrop-blur|bg-ground|border-strong-line/);
  assert.ok(menu.includes(`sideOffset = ${measures.offset},`));
});

test("the content passes `container` and what the panel does where the window has no room", () => {
  assert.match(source, /MenuContentProps/);
  assert.match(
    menu,
    /"align" \| "alignOffset" \| "side" \| "sideOffset" \| "collisionAvoidance"/,
  );
  assert.match(menu, /Pick<MenuPrimitive\.Portal\.Props, "container">/);
});

test("the part has no size prop and no shadow", () => {
  const code = source.replace(/^\s*\/\/.*$/gm, "");
  assert.doesNotMatch(code, /\bsize\??:/);
  assert.doesNotMatch(code, /shadow/);
});

test("the class merge keeps the classes of a caller over the part's own", () => {
  assert.equal(
    classNames("flex flex-wrap items-center gap-1", "gap-2"),
    "flex flex-wrap items-center gap-2",
  );
});

// The keys the rules of the page list, held to the installed code that answers them.
test("Base UI answers the keys the page lists", () => {
  const bar = baseUi("menubar/Menubar.js");
  assert.match(bar, /role: 'menubar'/);
  assert.match(bar, /loopFocus = true/);
  assert.match(bar, /enableHomeAndEndKeys: true/);
  assert.match(bar, /modal = true/);
  assert.match(bar, /orientation = 'horizontal'/);
  const code = baseUi("menu/trigger/MenuTrigger.js");
  assert.match(code, /isInMenubar \? \{\s+role: 'menuitem'/);
  // Hover opens a neighbor once a menu of the bar is open, and never before.
  assert.match(code, /openOnHoverProp \?\? parentMenubarHasSubmenuOpen/);
  // A trigger opens its menu from the keyboard with the arrow that points into the menu, which
  // is Down in a horizontal bar, and with Enter and Space.
  const navigation = baseUi("floating-ui-react/hooks/useListNavigation.js");
  assert.match(
    navigation,
    /function isCrossOrientationOpenKey[\s\S]*?const horizontal = key === _constants\.ARROW_DOWN;/,
  );
  assert.match(
    navigation,
    /event\.key === 'Enter' \|\| event\.key\.trim\(\) === ''/,
  );
  // Left closes a menu of the bar and hands the arrow to the bar, which moves to its neighbor.
  assert.match(
    navigation,
    /isCrossOrientationCloseKey\(event\.key, orientation, rtl, isGrid\)/,
  );
  assert.match(
    baseUi("menu/root/MenuRoot.js"),
    /parentOrientation: parent\.type === 'menubar' \? parent\.context\.orientation : undefined/,
  );
  // Focus goes into the menu on open, and back to the trigger on Escape.
  assert.match(baseUi("menu/popup/MenuPopup.js"), /useDismiss|returnFocus/);
});

// The words of a trigger stand on the ground of the page, or on the wash of the ink over it.
test("the words of a trigger read at AA on the ground and on the wash, in both themes", () => {
  for (const name of themes) {
    const document = themeDocument(name);
    const ground = resolveColor(document, "role.ground").hex;
    const ink = resolveColor(document, "role.ink").hex;
    const wash = mixOnto(ink, ground, measures.wash / 100);
    for (const [where, field] of [
      ["ground", ground],
      ["wash", wash],
    ] as const) {
      const ratio = contrastRatio(ink, field);
      assert.ok(ratio >= 4.5, `${name}: ink on ${where}, ${ratio.toFixed(2)}`);
    }
  }
});
