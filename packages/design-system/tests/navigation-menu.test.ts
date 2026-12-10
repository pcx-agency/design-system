import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { typography } from "../generated/typography.ts";
import { classNames } from "../source/class-names.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { buttonClasses } from "../source/components/button-classes.ts";
import { layerClasses } from "../source/components/layer.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { navigationMenuMeasures as measures } from "../source/components/navigation-menu-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare } from "./source-classes.ts";

// The classes of the navigation menu, read from its source: a test can't run the component.
const source = readFileSync(
  new URL("../source/components/navigation-menu.tsx", import.meta.url),
  "utf8",
);
const theme = readFileSync(
  new URL("../generated/theme.css", import.meta.url),
  "utf8",
);

// A file of the installed Base UI navigation menu, so the keys the page lists are held to the
// code that answers them.
const baseUi = function baseUi(name: string) {
  return readFileSync(
    new URL(
      `../node_modules/@base-ui/react/navigation-menu/${name}`,
      import.meta.url,
    ),
    "utf8",
  );
};

// The classes of a named constant in the source. The constant is a string, or a `classNames`
// call whose pieces are strings and references to the Button's classes, which are read here.
const classesOf = function classesOf(name: string) {
  const start = source.indexOf(`const ${name} =`);
  assert.notEqual(start, -1, name);
  const statement = source
    .slice(start, source.indexOf(";\n", start))
    .replace(
      /buttonClasses\.(touch|focus|disabled)/g,
      (_, key: keyof typeof buttonClasses) => `"${buttonClasses[key]}"`,
    );
  const text = [...statement.matchAll(/"([^"]+)"/g)]
    .map(([, found = ""]) => found)
    .join(" ");
  assert.notEqual(text, "", name);
  return text.split(" ");
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 40 for `h-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in the classes`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const item = classesOf("classesForItem");
const row = classesOf("classesForRow");
const trigger = partSource("NavigationMenuTrigger");
const content = partSource("NavigationMenuContent");
const list = partSource("NavigationMenuList");
const root = partSource("NavigationMenu");

const parts = [
  "NavigationMenu",
  "NavigationMenuList",
  "NavigationMenuItem",
  "NavigationMenuTrigger",
  "NavigationMenuContent",
  "NavigationMenuLink",
];

test("the navigation menu exports its six parts, and nothing else", () => {
  const exported = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.deepEqual(exported, parts);
  assert.equal(exported.length, measures.parts);
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

// A name whose last word ends in a long letter takes the "For" form.
test("every part has an exported type of its props, named by the naming rule, and a slot", () => {
  for (const name of parts) {
    const type = /[dfhlkb]$/.test(name) ? `PropsFor${name}` : `${name}Props`;
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${type}\\b`), name);
    const slot = name.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
    assert.match(partSource(name), new RegExp(`data-slot="${slot}"`), name);
  }
});

test("the measures hold an item of the bar: height, padding, gap, chevron and wash", () => {
  assert.equal(pixelsOf(item, "h"), measures.item.height);
  assert.equal(pixelsOf(item, "px"), measures.item.padding);
  assert.equal(pixelsOf(item, "gap"), measures.item.gap);
  assert.match(
    trigger,
    new RegExp(`\\bpr-${measures.item.beside / measures.unit}\\b`),
  );
  assert.equal(measures.item.beside, measures.item.padding - measures.unit);
  assert.ok(
    item.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.icon / measures.unit}`,
    ),
  );
  for (const name of ["text-small", "font-semi-bold", "text-ink"]) {
    assert.ok(item.includes(name), name);
  }
  assert.ok(item.includes(`hover:bg-ink/${keyForShare(measures.wash)}`));
  assert.match(
    trigger,
    new RegExp(`data-popup-open:bg-ink/${keyForShare(measures.wash)}`),
  );
});

test("the bar wraps, with the measured gap, and never scrolls sideways", () => {
  const classes = list.split(/[\s"]+/);
  assert.ok(classes.includes("flex-wrap"));
  assert.equal(pixelsOf(classes, "gap"), measures.gap);
  assert.doesNotMatch(list, /overflow-x-(?:auto|scroll)/);
});

test("an item of the bar takes a press of 44 pixels on a touch screen, as the Button does", () => {
  const size = measures.touch / measures.unit;
  assert.ok(item.includes(`pointer-coarse:after:min-h-${size}`));
  assert.ok(item.includes(`pointer-coarse:after:min-w-${size}`));
});

test("the chevron points down, and up while the panel is open, and has no color of its own", () => {
  assert.match(
    trigger,
    /<IconChevron className="rotate-90 group-data-popup-open\/navigation-menu-trigger:-rotate-90" \/>/,
  );
  assert.match(trigger, /group\/navigation-menu-trigger/);
});

test("a link of a panel is a row of the measured height, with a name and one line of description", () => {
  assert.equal(pixelsOf(row, "min-h"), measures.row.height);
  assert.equal(pixelsOf(row, "px"), measures.row.padding);
  assert.equal(pixelsOf(row, "py"), measures.row.block);
  const small = typography.styles.find((style) => style.key === "small");
  assert.ok(small?.lineHeightPixels);
  assert.equal(
    measures.row.described,
    2 * measures.row.block + 2 * small.lineHeightPixels,
  );
  assert.ok(row.includes("text-small"));
  assert.ok(row.includes(`hover:bg-ink/${keyForShare(measures.wash)}`));
  assert.match(
    partSource("NavigationMenuLink"),
    /className="text-small text-muted-ink"/,
  );
  assert.ok(classesOf("classesForName").includes("font-semi-bold"));
});

test("the corner of a row is the corner of the panel less its padding", () => {
  const padding = measures.panel.padding / measures.unit;
  assert.ok(row.includes(`rounded-control-in-${padding}`));
  assert.match(content, new RegExp(`\\bp-${padding}\\b`));
});

test("the panel has the measured width and stays inside the window", () => {
  assert.match(
    content,
    new RegExp(`\\bw-${measures.panel.width / measures.unit}\\b`),
  );
  assert.match(content, /max-w-\[calc\(var\(--available-width\)_-_2px\)\]/);
  assert.match(content, /max-h-\[calc\(var\(--available-height\)_-_2px\)\]/);
  assert.match(content, /overflow-y-auto/);
});

test("the popup is the panel of the Menu, with its numbers read from the Menu", () => {
  assert.equal(measures.panel.offset, menuMeasures.panel.offset);
  assert.equal(measures.windowRoom, menuMeasures.windowRoom);
  assert.equal(measures.motion, menuMeasures.motion);
  assert.match(root, /sideOffset=\{menuMeasures\.panel\.offset\}/);
  assert.match(root, /collisionPadding=\{menuMeasures\.windowRoom\}/);
  assert.match(root, /side="bottom"/);
  assert.match(root, /layerClasses\.positioner,/);
  assert.ok(!source.includes(layerClasses.positioner));
  assert.match(root, /layerClasses\.panel,\s+layerClasses\.motion,/);
});

test("the press, the focus and the disabled look of an item are the Button's, read and never typed", () => {
  for (const key of ["touch", "focus", "disabled"] as const) {
    assert.ok(source.includes(`buttonClasses.${key}`), key);
    assert.ok(!source.includes(buttonClasses[key]), key);
  }
  assert.ok(row.includes("outline-focus"));
});

test("the panel passes on what it does where the window has no room", () => {
  assert.match(source, /"align" \| "collisionAvoidance"/);
  assert.ok(root.includes("collisionAvoidance={collisionAvoidance}"));
});

test("the classes of the panel and its motion are never typed twice", () => {
  assert.ok(!source.includes(layerClasses.panel));
  assert.ok(!source.includes(layerClasses.motion));
  assert.doesNotMatch(source, /backdrop-blur|bg-ground\//);
});

// The popup takes the Menu's motion whole, and only its list of moving properties grows by
// the width and the height, which the merge lets win.
test("the popup follows the size of its content, in the time of the motion, and stands still with reduced motion", () => {
  const popup = classNames(
    layerClasses.panel,
    layerClasses.motion,
    classesOf("classesForPopup").join(" "),
  ).split(" ");
  assert.ok(popup.includes("transition-[opacity,translate,width,height]"));
  assert.ok(!popup.includes("transition-[opacity,translate]"));
  assert.ok(popup.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(popup.includes("motion-reduce:transition-none"));
  for (const name of layerClasses.panel.split(" ")) {
    assert.ok(popup.includes(name), name);
  }
  for (const name of ["h-(--popup-height)", "w-(--popup-width)"]) {
    assert.ok(popup.includes(name), name);
  }
  assert.ok(popup.includes("max-h-(--available-height)"));
  assert.ok(popup.includes("origin-(--transform-origin)"));
  const motion = classesOf("classesForMotion");
  assert.ok(motion.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(motion.includes("motion-reduce:transition-none"));
  assert.ok(
    !motion.some((name) =>
      /translate-x-(?!1$)/.test(name.split(":").at(-1) ?? ""),
    ),
  );
});

test("only opacity, translate and the size of the popup move", () => {
  for (const [, moving = ""] of source.matchAll(/transition-\[([^\]]+)\]/g)) {
    for (const property of moving.split(",")) {
      assert.ok(
        ["opacity", "translate", "width", "height"].includes(property),
        property,
      );
    }
  }
  assert.doesNotMatch(source, /\bscale-|\banimate-|zoom-in|fade-in|slide-in/);
});

test("there is no size prop, no indicator, no arrow and no backdrop", () => {
  assert.doesNotMatch(source, /\bsize\??:/);
  assert.doesNotMatch(
    source,
    /NavigationMenuPrimitive\.(?:Icon|Arrow|Backdrop)\b/,
  );
});

test("the current page carries a line of the measured weight in Electric Blue with round ends, never a fill of the link", () => {
  const name = classesOf("classesForName");
  // The line is a bar under the name, as wide as the name, drawn only on the current page.
  for (const own of [
    "relative",
    "w-fit",
    "after:absolute",
    "after:inset-x-0",
    "after:hidden",
    "after:h-(--line-strong)",
    "after:rounded-pill",
    "after:bg-electric-blue-ink",
    "group-data-active/navigation-menu-link:after:block",
  ]) {
    assert.ok(name.includes(own), own);
  }
  // Forced colors take a fill away, so the name is underlined there.
  assert.ok(
    name.includes(
      "forced-colors:group-data-active/navigation-menu-link:underline",
    ),
  );
  assert.match(theme, new RegExp(`--line-strong: ${measures.line}px;`));
  // The bar is the only fill in Electric Blue: the link itself never takes one.
  assert.deepEqual(source.match(/\S*bg-electric-blue\S*/g), [
    "after:bg-electric-blue-ink",
  ]);
  // Base UI names the current page itself.
  assert.match(
    baseUi("link/NavigationMenuLink.js"),
    /'aria-current': active \? 'page' : undefined/,
  );
});

test("a link closes the menu when it is pressed, and the bar and its popup have names apart", () => {
  assert.match(partSource("NavigationMenuLink"), /closeOnClick = true/);
  assert.match(root, /label = "Main"/);
  assert.match(root, /popupLabel = `\$\{label\}, links`/);
  assert.equal(root.match(/aria-label=\{label\}/g)?.length, 1);
  assert.equal(root.match(/aria-label=\{popupLabel\}/g)?.length, 1);
  // Base UI draws both the root and the popup as a nav.
  assert.match(baseUi("popup/NavigationMenuPopup.js"), /'nav'/);
});

test("the context of a panel is named in Pascal case and given as a value", () => {
  assert.match(source, /const InsideContent = createContext\(false\)/);
  assert.match(content, /<InsideContent value>/);
  assert.doesNotMatch(source, /\.Provider/);
});

// The names the classes use, read from the installed Base UI, so a rename there fails here.
test("the variables and the attribute the classes use are the ones Base UI sets", () => {
  const popupVariables = baseUi("popup/NavigationMenuPopupCssVars.js");
  for (const name of ["--popup-width", "--popup-height"]) {
    assert.ok(popupVariables.includes(`'${name}'`), name);
    assert.ok(source.includes(`(${name})`), name);
  }
  const positionerVariables = baseUi(
    "positioner/NavigationMenuPositionerCssVars.js",
  );
  for (const name of [
    "--positioner-width",
    "--positioner-height",
    "--available-width",
    "--available-height",
    "--transform-origin",
  ]) {
    assert.ok(positionerVariables.includes(`'${name}'`), name);
    assert.ok(source.includes(`(${name})`), name);
  }
  assert.ok(
    baseUi("content/NavigationMenuContentDataAttributes.js").includes(
      "'data-activation-direction'",
    ),
  );
  assert.ok(source.includes("data-[activation-direction=right]"));
  assert.ok(
    baseUi("trigger/NavigationMenuTriggerDataAttributes.js").includes(
      "popupOpen",
    ),
  );
});

test("the delays of hover are Base UI's own, as the measures say", () => {
  const rootCode = baseUi("root/NavigationMenuRoot.js");
  assert.match(rootCode, new RegExp(`delay = ${measures.delay},`));
  assert.match(rootCode, new RegExp(`closeDelay = ${measures.closing},`));
  assert.doesNotMatch(source, /\bdelay=|closeDelay=/);
});

// The keys the rules of the page list, held to the installed code that answers them.
test("Base UI answers the keys the page lists", () => {
  const triggerCode = baseUi("trigger/NavigationMenuTrigger.js");
  assert.match(
    triggerCode,
    /orientation === 'horizontal' && event\.key === 'ArrowDown'/,
  );
  // A trigger stays in the order of Tab, and so does a link.
  assert.match(triggerCode, /tabIndex: 0,/);
  assert.match(baseUi("link/NavigationMenuLink.js"), /tabIndex: undefined,/);
  // The bar moves with the arrow keys and stops at its ends.
  const listCode = baseUi("list/NavigationMenuList.js");
  assert.match(listCode, /loopFocus: false,\s+orientation: orientation,/);
  // Escape and a press outside close the popup, through the dismiss of the list.
  assert.match(listCode, /useDismiss\)\(context, \{/);
  // Focus goes back to the trigger after Escape, but not after a hover, a press outside or a
  // move of the focus.
  assert.match(
    baseUi("root/NavigationMenuRoot.js"),
    /blockedReturnFocusReasons = new Set\(\[_reasons\.REASONS\.triggerHover, _reasons\.REASONS\.outsidePress, _reasons\.REASONS\.focusOut\]\)/,
  );
  // Hover never opens a panel on a touch screen: a tap does.
  assert.match(triggerCode, /pointerType === 'touch' && isHover/);
});

// The words of an item stand on the ground of the panel, or on the wash of the ink over it.
test("the words of an item and of a row read at AA on the ground and on the wash, in both themes", () => {
  for (const name of themes) {
    const document = themeDocument(name);
    const ground = resolveColor(document, "role.ground").hex;
    const ink = resolveColor(document, "role.ink").hex;
    const muted = resolveColor(document, "role.muted-ink").hex;
    const wash = mixOnto(ink, ground, measures.wash / 100);
    for (const [label, letters] of [
      ["ink", ink],
      ["muted ink", muted],
    ] as const) {
      for (const [where, field] of [
        ["ground", ground],
        ["wash", wash],
      ] as const) {
        const ratio = contrastRatio(letters, field);
        assert.ok(
          ratio >= 4.5,
          `${name}: ${label} on ${where}, ${ratio.toFixed(2)}`,
        );
      }
    }
  }
});

test("the line of the current page reads at three to one on the ground and on the wash, in both themes", () => {
  for (const name of themes) {
    const document = themeDocument(name);
    const ground = resolveColor(document, "role.ground").hex;
    const ink = resolveColor(document, "role.ink").hex;
    const line = resolveColor(document, "role.electric-blue-ink").hex;
    const wash = mixOnto(ink, ground, measures.wash / 100);
    for (const field of [ground, wash]) {
      const ratio = contrastRatio(line, field);
      assert.ok(ratio >= 3, `${name}: ${ratio.toFixed(2)}`);
    }
  }
});
