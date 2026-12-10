import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { sideBarMeasures as measures } from "../source/components/side-bar-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

import { keyForShare, writeOutShared } from "./source-classes.ts";

// The classes of the side bar, read from its source: a test can't run the component itself.
// The names of the classes of words it shares are written out as the classes they stand for.
const source = writeOutShared(
  readFileSync(
    new URL("../source/components/side-bar.tsx", import.meta.url),
    "utf8",
  ),
);

// The code alone, with its comments cut away, so a note about a rule is not a breach.
const code = source
  .replaceAll(/\/\*[\s\S]*?\*\//g, "")
  .replaceAll(/^\s*\/\/.*$/gm, "");

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The classes of a named constant, written as one string or as the last string of a call.
const classesOf = function classesOf(name: string) {
  const start = source.indexOf(`const ${name} =`);
  assert.notEqual(start, -1, name);
  const end = source.indexOf(";\n", start);
  return [...source.slice(start, end).matchAll(/"([^"\n]*)"/g)]
    .flatMap(([, text = ""]) => text.split(" "))
    .filter((one) => one.length > 0);
};

// The step of the unit of space a class draws, such as 10 for `h-10`, in pixels.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const found = classes.find((name) =>
    new RegExp(`^${prefix}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

const row = classesOf("classesForRow");
const large = classesOf("classesForLarge");
const current = classesOf("classesForCurrent");
const column = classesOf("classesForColumn");
const end = classesOf("classesForEnd");
const item = classesOf("classesForActionItem");

// The classes of an exported part, split at spaces and quotes.
const partClasses = function partClasses(name: string) {
  return partSource(name).split(/[\s"`]+/);
};

const pieces = [
  "SideBarProvider",
  "SideBar",
  "SideBarTrigger",
  "SideBarInset",
  "SideBarHeader",
  "SideBarContent",
  "SideBarFooter",
  "SideBarGroup",
  "SideBarGroupLabel",
  "SideBarList",
  "SideBarItem",
  "SideBarLink",
  "SideBarButton",
  "SideBarAction",
  "SideBarCount",
  "SideBarInnerList",
];

test("the side bar exports its pieces and its hook, and the measures count them", () => {
  for (const name of pieces) {
    assert.match(
      source,
      new RegExp(`^export const ${name} = function ${name}\\b`, "m"),
    );
  }
  assert.match(source, /^export \{ useSideBar \};$/m);
  assert.equal(pieces.length + 1, measures.parts);
  // No rail: the edge takes no press, and the trigger and the key open and close the side bar.
  // No skeleton, no input and no separator of its own, and no floating or inset look.
  assert.doesNotMatch(
    code,
    /Rail|Skeleton|SideBarInput|SideBarSeparator|floating/,
  );
});

test("the measures hold the widths, open and narrowed to marks", () => {
  assert.ok(
    column.includes(
      `[--side-bar-width:--spacing(${measures.width.open / measures.unit})]`,
    ),
  );
  assert.match(
    source,
    new RegExp(
      `icon: "hidden tablet:flex data-closed:w-${measures.width.narrowed / measures.unit}"`,
    ),
  );
  // Narrowed, the column is a square row and the room of the side bar on each side.
  assert.equal(
    measures.width.narrowed,
    measures.row.height + 2 * measures.room,
  );
});

test("the head, the body and the foot keep the room of the side bar at every side", () => {
  for (const name of ["SideBarHeader", "SideBarContent", "SideBarFooter"]) {
    assert.equal(pixelsOf(partClasses(name), "p"), measures.room, name);
  }
  assert.equal(pixelsOf(partClasses("SideBarContent"), "gap"), measures.groups);
  // Groups stand clearly apart: further than the rows of a group.
  assert.ok(measures.groups >= 4 * measures.between);
});

test("the measures hold the row: its height, padding, gap, mark and the room between rows", () => {
  assert.equal(pixelsOf(row, "h"), measures.row.height);
  assert.equal(pixelsOf(row, "px"), measures.row.padding);
  assert.equal(pixelsOf(row, "gap"), measures.row.gap);
  assert.ok(
    row.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.mark / measures.unit}`,
    ),
  );
  assert.equal(pixelsOf(partClasses("SideBarList"), "gap"), measures.between);
  // The touch box reaches the middle of the room between two rows, and no further.
  assert.equal(measures.row.height + measures.between, measures.touch);
  // The shape of a row takes the inner corner.
  assert.ok(row.includes("rounded-control-in-1"));
});

test("the large row of the head and the foot lines its tile up with the marks of the rows", () => {
  assert.equal(pixelsOf(large, "h"), measures.large.height);
  assert.equal(pixelsOf(large, "ps"), measures.large.start);
  assert.equal(pixelsOf(large, "gap"), measures.large.gap);
  assert.ok(large.includes("text-ink"));
  // The middle of the tile is the middle of a mark.
  assert.equal(
    measures.large.start + measures.large.tile / 2,
    measures.row.padding + measures.mark / 2,
  );
  // The tile fits the square of a narrowed row.
  assert.ok(measures.large.tile <= measures.row.height);
});

test("a count, an action and a chevron share one box at the end of a row", () => {
  assert.equal(pixelsOf(end, "h"), measures.end.box);
  assert.equal(pixelsOf(end, "min-w"), measures.end.box);
  // The box stands 4 pixels into the padding of the row, so 8 from its end.
  assert.ok(end.includes("-me-1"));
  assert.equal(measures.row.padding - measures.unit, measures.end.inset);
  const action = partClasses("SideBarAction");
  assert.equal(pixelsOf(action, "size"), measures.end.box);
  assert.equal(pixelsOf(action, "end"), measures.end.inset);
  assert.equal(
    pixelsOf(action, "top"),
    (measures.row.height - measures.end.box) / 2,
  );
  assert.match(partSource("SideBarAction"), /<IconMore \/>/);
  assert.match(partSource("SideBarAction"), /aria-label=\{label\}/);
  assert.ok(partSource("SideBarCount").includes("tabular-nums"));
});

test("an action shows under the pointer, with the focus, while its menu is open and on a touch screen", () => {
  const action = partClasses("SideBarAction");
  for (const name of [
    "opacity-0",
    "group-hover/side-bar-item:opacity-100",
    "group-focus-within/side-bar-item:opacity-100",
    "data-popup-open:opacity-100",
    "pointer-coarse:opacity-100",
    "group-data-narrowed/side-bar:hidden",
    "focus-visible:outline-offset-focus-in-2",
  ]) {
    assert.ok(action.includes(name), name);
  }
  // The count gives way to the action, and on a touch screen the row makes room for both.
  assert.ok(
    item.some(
      (name) =>
        name.includes(":is(:hover,:focus-within)") &&
        name.endsWith(":opacity-0"),
    ),
  );
  assert.ok(
    item.some(
      (name) => name.startsWith("pointer-coarse:") && name.endsWith(":pe-10"),
    ),
  );
  // The part names its own slots after the props, so a trigger never gives them its own names.
  assert.match(
    partSource("SideBarAction"),
    /\{\.\.\.props\}\n[^\n]*\n\s+data-slot="side-bar-action">/,
  );
  assert.match(
    partSource("SideBarButton"),
    /\{\.\.\.props\}\n(?:[^\n]*\n){2}\s+data-slot="side-bar-button"/,
  );
});

test("the label of a group is the label style of the system, on the line of the words of the rows", () => {
  assert.equal(pixelsOf(partClasses("SideBarGroupLabel"), "h"), measures.label);
  assert.equal(
    pixelsOf(partClasses("SideBarGroupLabel"), "px"),
    measures.row.padding,
  );
  for (const name of ["text-label", "text-muted-ink", "uppercase"]) {
    assert.ok(partClasses("SideBarGroupLabel").includes(name), name);
  }
});

test("an inner list starts its words on the line of the words above, behind a hairline under the mark", () => {
  const inner = partClasses("SideBarInnerList");
  assert.equal(pixelsOf(inner, "ps"), measures.inner.depth);
  assert.equal(
    measures.inner.depth + measures.row.padding,
    measures.row.padding + measures.mark + measures.row.gap,
  );
  assert.ok(
    inner.includes(`before:start-${measures.inner.line / measures.unit}`),
  );
  assert.equal(measures.inner.line, measures.row.padding + measures.mark / 2);
  assert.ok(inner.includes("before:bg-line"));
  assert.doesNotMatch(partSource("SideBarInnerList"), /strong-line/);
});

test("a row is the small style at the semi-bold weight, muted, and takes the ink and its washes", () => {
  for (const name of [
    "text-small",
    "font-semi-bold",
    "text-muted-ink",
    "hover:text-ink",
    `hover:bg-ink/${keyForShare(measures.wash.hover)}`,
    `active:bg-ink/${keyForShare(measures.wash.pressed)}`,
    `data-popup-open:bg-ink/${keyForShare(measures.wash.hover)}`,
  ]) {
    assert.ok(row.includes(name), name);
  }
  // The outline stands inside the row, because the body of the side bar and an inner list clip.
  assert.ok(row.includes("focus-visible:outline-offset-focus-in-2"));
  assert.match(
    source,
    /buttonClasses\.touch,\n\s+buttonClasses\.focus,\n\s+buttonClasses\.disabled,/,
  );
});

test("the current page is a field of Electric Blue with the ink of that blue, and says so", () => {
  assert.ok(
    current.includes(
      `aria-[current=page]:bg-electric-blue-ink/${keyForShare(measures.wash.current)}`,
    ),
  );
  assert.ok(current.includes("aria-[current=page]:text-electric-blue-ink"));
  assert.match(
    partSource("SideBarLink"),
    /"aria-current": isCurrent \? "page" : undefined/,
  );
});

test("the side bar is the solid ground with the strong line on the edge that faces the page", () => {
  for (const name of ["bg-ground", "border-strong-line"]) {
    assert.ok(column.includes(name), name);
  }
  assert.match(source, /left: "justify-end border-r",\n\s+right: "border-l",/);
  assert.doesNotMatch(code, /rounded-(?:lg|xl|md)|shadow|ring-/);
});

test("the width, the colors and the chevron move over the motion of the measures, and jump with reduced motion", () => {
  assert.ok(column.includes("transition-[width]"));
  assert.ok(column.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.ok(column.includes("motion-reduce:transition-none"));
  assert.ok(row.includes("motion-reduce:transition-none"));
  assert.match(
    source,
    /"text-muted-ink transition-transform duration-motion group-aria-expanded\/side-bar-row:rotate-90 motion-reduce:transition-none"/,
  );
  assert.ok(
    partClasses("SideBarAction").includes("motion-reduce:transition-none"),
  );
});

test("the side bar is a named nav that keeps to the top, and the server draws the wide column", () => {
  const sideBar = partSource("SideBar");
  assert.match(sideBar, /<nav\s+id=\{navigationId\}\s+aria-label=\{label\}/);
  assert.match(sideBar, /label = "Main"/);
  assert.match(sideBar, /side = "left"/);
  assert.match(sideBar, /collapsible = "offcanvas"/);
  for (const name of ["sticky", "top-0", "h-dvh", "max-h-full", "self-start"]) {
    assert.ok(column.includes(name), name);
  }
  assert.match(source, /offcanvas: "hidden tablet:flex/);
  assert.match(
    source,
    /phoneOnServer = function phoneOnServer\(\) \{\n\s+return false;/,
  );
  // A side bar that slides away takes no focus while it is away.
  assert.match(sideBar, /inert=\{isAway \|\| undefined\}/);
});

test("on a phone the side bar is the Sheet at its side, named by its unseen title", () => {
  const sideBar = partSource("SideBar");
  assert.match(
    sideBar,
    /<Sheet open=\{isOpenOnPhone\} onOpenChange=\{setOpenOnPhone\}>/,
  );
  assert.match(sideBar, /side=\{side\}/);
  assert.match(
    sideBar,
    /<SheetTitle className="sr-only">\{label\}<\/SheetTitle>/,
  );
});

test("the trigger is the ghost Button in the ink with the panel mark, and says what it opens", () => {
  const trigger = partSource("SideBarTrigger");
  assert.match(trigger, /variant = "ghost"/);
  assert.match(trigger, /color = "ink"/);
  assert.match(trigger, /label = "Side bar"/);
  assert.match(trigger, /aria-expanded=\{isExpanded\}/);
  assert.match(trigger, /aria-controls=/);
  assert.match(trigger, /<IconPanel \/>/);
});

test("the inset is a main by default, or a div, and never a control", () => {
  const inset = partSource("SideBarInset");
  assert.match(inset, /isMain = true,/);
  assert.match(inset, /isMain \? "main" : "div"/);
  assert.doesNotMatch(inset, /render|tabIndex/);
});

test("the provider writes no cookie, and takes a key from the window only when asked", () => {
  assert.doesNotMatch(code, /cookie|localStorage|sessionStorage/);
  assert.equal(code.match(/window\.addEventListener/g)?.length, 1);
  const provider = partSource("SideBarProvider");
  assert.match(provider, /hasShortcut = false/);
  assert.match(provider, /if \(!hasShortcut\) \{\n\s+return undefined;/);
  // The shortcut is Control or Command with B, and never while a person types.
  assert.match(provider, /event\.key\.toLowerCase\(\) !== "b"/);
  assert.match(provider, /!\(event\.ctrlKey \|\| event\.metaKey\)/);
  assert.match(provider, /isTyping\(event\.target\)/);
  assert.match(source, /"input, textarea, select, \[contenteditable\]"/);
  assert.match(source, /target\.isContentEditable/);
});

test("narrowed to marks, the words stay in the page, a hint shows them, and the rest gives way", () => {
  assert.match(
    source,
    /group-data-narrowed\/side-bar:sr-only">\n\s+\{children\}/,
  );
  assert.ok(
    partClasses("SideBarGroupLabel").includes(
      "group-data-narrowed/side-bar:sr-only",
    ),
  );
  assert.match(
    partSource("SideBarItem"),
    /group-data-narrowed\/side-bar:\[&_\[data-slot=collapsible-content\]\]:hidden/,
  );
  assert.ok(end.includes("group-data-narrowed/side-bar:hidden"));
  for (const name of ["SideBarLink", "SideBarButton"]) {
    assert.match(partSource(name), /<Hint disabled=\{!isNarrowed\}>/, name);
  }
});

test("a row that opens a menu shows the chevron of a menu, and one that opens a list the chevron of a list", () => {
  const button = partSource("SideBarButton");
  assert.match(button, /const hasMenu = props\["aria-haspopup"\] === "menu";/);
  assert.match(button, /const hasList = expanded !== undefined && !hasMenu;/);
  assert.match(
    source,
    /"rotate-90 text-muted-ink in-data-\[slot=side-bar-footer\]:-rotate-90"/,
  );
});

test("a group label names its group for a screen reader, with its own ID or the caller's", () => {
  assert.match(partSource("SideBarGroup"), /aria-labelledby=\{nameId\}/);
  const label = partSource("SideBarGroupLabel");
  assert.match(label, /const id = callerId \?\? group\?\.ownNameId;/);
  assert.match(label, /group\?\.setNameId\(id\);/);
  assert.match(label, /<div\s+id=\{id\}/);
});

test("a link row keeps the ref of the caller and the ref of its hint", () => {
  const link = partSource("SideBarLink");
  // Base UI merges the ref of an element given to `render`, never the refs `mergeProps` sees:
  // the row is built as an element that keeps the caller's ref, and the hint takes it whole.
  assert.match(link, /props: mergeProps<"a">\(props, closesSheet, \{/);
  assert.match(link, /<HintTrigger render=\{row\} \/>/);
  assert.doesNotMatch(link, /propsForTrigger/);
});

test("a link row is a plain link by default, and a link of a router through `render`", () => {
  // Hard-wired to a plain link, every press on the side bar of a Next app loaded the whole page.
  const link = partSource("SideBarLink");
  assert.match(
    source,
    /^export type PropsForSideBarLink = useRender\.ComponentProps<"a"> & \{/m,
  );
  assert.match(
    link,
    /const row = useRender\(\{\n\s+defaultTagName: "a",\n\s+render,/,
  );
  assert.match(link, /state: \{ slot: "side-bar-link" \}/);
  assert.match(link, /"aria-current": isCurrent \? "page" : undefined,/);
  assert.match(
    link,
    /classNames\(classesForRow, classesForCurrent, className\)/,
  );
  assert.match(source, /`render=\{<NextLink href="\/color" \/>\}`/);
});

test("a window that grows past the tablet width forgets the open sheet", () => {
  const provider = partSource("SideBarProvider");
  assert.match(provider, /if \(wasPhone !== isPhone\) \{/);
  assert.match(provider, /if \(!isPhone\) \{\n\s+setOpenOnPhone\(false\);/);
});

test("nothing random is drawn while rendering", () => {
  assert.doesNotMatch(code, /Math\.random|Date\.now|new Date/);
});

// The words of a row reach 4.5 to one at rest, under the pointer, pressed and current, and the
// focus outline three to one against every field a row takes, in both themes.
test("the words of every state and the focus outline reach their floors in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const ground = role("ground");
    const hovered = mixOnto(role("ink"), ground, measures.wash.hover / 100);
    const pressed = mixOnto(role("ink"), ground, measures.wash.pressed / 100);
    const currentField = mixOnto(
      role("electric-blue-ink"),
      ground,
      measures.wash.current / 100,
    );
    const pairs = [
      {
        name: "a row at rest",
        ratio: contrastRatio(role("muted-ink"), ground),
        floor: 4.5,
      },
      {
        name: "a row under the pointer",
        ratio: contrastRatio(role("ink"), hovered),
        floor: 4.5,
      },
      {
        name: "a row pressed",
        ratio: contrastRatio(role("ink"), pressed),
        floor: 4.5,
      },
      {
        name: "the second line of a large row under the pointer",
        ratio: contrastRatio(role("muted-ink"), hovered),
        floor: 4.5,
      },
      {
        name: "the current page",
        ratio: contrastRatio(role("electric-blue-ink"), currentField),
        floor: 4.5,
      },
      {
        name: "the focus outline on the current page",
        ratio: contrastRatio(role("focus"), currentField),
        floor: 3,
      },
      {
        name: "the focus outline under the pointer",
        ratio: contrastRatio(role("focus"), hovered),
        floor: 3,
      },
    ];
    for (const { name, ratio, floor } of pairs) {
      assert.ok(ratio >= floor, `${theme} ${name}: ${ratio.toFixed(2)}`);
    }
  }
});
