import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { dialogMeasures } from "../source/components/dialog-measures.ts";
import { closeButtonLook, layerClasses } from "../source/components/layer.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { sheetMeasures as measures } from "../source/components/sheet-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { strengths } from "../source/strengths.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the sheet, read from its source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
// The sizes of the Sheet stand in a file of their own, which a server can use, and are read
// first.
const source = `${read("sheet-classes.ts")}\n${read("sheet.tsx")}`;
const button = read("button.tsx");

// The classes of a named constant in the source.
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

// The pixels a class of the unit of space draws, such as 24 for `p-6`.
const pixels = function pixels(name: string) {
  return Number(name.slice(name.lastIndexOf("-") + 1)) * measures.unit;
};

// What `sheetClasses` holds, by name.
const [, sizesText = ""] =
  /export const sheetClasses = \{([^}]+)\}/.exec(source) ?? [];
const sizes = Object.fromEntries(
  [...sizesText.matchAll(/(\w+): "([^"]+)"/g)].map(
    ([, key = "", value = ""]) => [key, value],
  ),
) as Record<
  "width" | "height" | "heightFull" | "span" | "room" | "homeBar" | "notch",
  string
>;

// The classes of each side in a named table of the source, with what it reads from
// `sheetClasses` written out.
const tableBySide = function tableBySide(name: string) {
  const [, table = ""] =
    new RegExp(`const ${name} = \\{([\\s\\S]+?)\\} as const`).exec(source) ??
    [];
  return Object.fromEntries(
    [...table.matchAll(/(\w+): `([^`]+)`/g)].map(([, side = "", text = ""]) => [
      side,
      text
        .replaceAll(
          /\$\{sheetClasses\.(\w+)\}/g,
          (_, key: string) => sizes[key as keyof typeof sizes] ?? "",
        )
        .split(" "),
    ]),
  ) as Record<"top" | "right" | "bottom" | "left", string[]>;
};

const content = partSource("SheetContent");
const place = tableBySide("classesForSide");
const room = tableBySide("classesForRoom");
const motion = classesOf("classesForMotion");
const sides = ["top", "right", "bottom", "left"] as const;

test("the sheet exports its nine parts, each with the type of its props", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.deepEqual(parts, [
    "Sheet",
    "SheetTrigger",
    "SheetClose",
    "SheetContent",
    "SheetHeader",
    "SheetBody",
    "SheetFooter",
    "SheetTitle",
    "SheetDescription",
  ]);
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    const type = /[dfhlkb]$/.test(name) ? `PropsFor${name}` : `${name}Props`;
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${type}\\b`), name);
  }
});

// The sheet itself draws nothing, so it sets no slot: every other piece does.
test("every piece that draws an element carries a data slot", () => {
  assert.doesNotMatch(source, /data-slot="sheet"/);
  for (const slot of [
    "sheet-trigger",
    "sheet-close",
    "sheet-scrim",
    "sheet-content",
    "sheet-close-button",
    "sheet-header",
    "sheet-body",
    "sheet-footer",
    "sheet-title",
    "sheet-description",
  ]) {
    assert.match(source, new RegExp(`data-slot="${slot}"`), slot);
  }
});

test("the sheet stands on Base UI's dialog, never on the Dialog of the design system", () => {
  assert.match(source, /from "@base-ui\/react\/dialog"/);
  assert.doesNotMatch(source, /from "\.\/dialog\.tsx"/);
});

test("the scrim, the surface, the head, the name, the words, the footer and the close button are the layer's", () => {
  for (const key of [
    "scrim",
    "surface",
    "header",
    "title",
    "description",
    "footer",
    "close",
  ] as const) {
    assert.match(source, new RegExp(`layerClasses\\.${key}\\b`), key);
    // A class string of the layer is never typed again.
    assert.ok(!source.includes(`"${layerClasses[key]}"`), key);
  }
  for (const typed of [
    "bg-scrim",
    "bg-ground",
    "text-heading",
    "top-3",
    "group/sheet",
  ]) {
    assert.ok(!source.includes(typed), typed);
  }
});

test("the actions stand at the foot, at least 32 pixels under the last block", () => {
  const footer = partSource("SheetFooter");
  const [, own = ""] = /layerClasses\.footer, "([^"]+)"/.exec(footer) ?? [];
  const classes = own.split(" ");
  // The footer takes the room that is left, so it stands at the foot of a tall sheet.
  assert.ok(classes.includes("mt-auto"));
  // Its own room on top and the gap of the sheet make the room over the actions.
  const ownRoom = classes.find((name) => name.startsWith("pt-")) ?? "";
  const gap = /"fixed z-50 flex flex-col (gap-\d+) /.exec(source)?.[1] ?? "";
  assert.equal(pixels(gap), measures.gap);
  assert.equal(pixels(ownRoom) + pixels(gap), measures.footerRoom);
  assert.equal(measures.footerRoom, dialogMeasures.footerRoom);
  assert.equal(measures.footerRoom, 2 * measures.gap);
});

test("a long sheet scrolls in its body, as the Dialog does, so the head, the close button and the actions stay", () => {
  // The whole surface scrolled, with the close button placed in it, so in a sheet taller than
  // the window the cross went out of sight with the head and the actions stood at the end.
  // The body is the one body of the layers, which the Dialog takes too, so the two never drift.
  const body = partSource("SheetBody");
  assert.match(body, /tabIndex = 0,/);
  assert.match(body, /tabIndex=\{tabIndex\}/);
  assert.match(
    body,
    /buttonClasses\.focus,\s*layerClasses\.body,\s*className,?\s*\)/,
  );
  assert.match(read("dialog.tsx"), /layerClasses\.body,/);
  // The body reaches the edges of the sheet by its padding, and never grows.
  const classes = layerClasses.body.split(" ");
  assert.ok(classes.includes(`-mx-${measures.padding / measures.unit}`));
  assert.ok(classes.includes(`px-${measures.padding / measures.unit}`));
  assert.ok(!classes.includes("flex-1"));
  // The body stands between the head and the footer, in the source as on the sheet.
  assert.ok(
    source.indexOf("export const SheetHeader") <
      source.indexOf("export const SheetBody"),
  );
  assert.ok(
    source.indexOf("export const SheetBody") <
      source.indexOf("export const SheetFooter"),
  );
});

test("the sheet holds its edge sizes once, in sheetClasses, for the Drawer to read", () => {
  assert.deepEqual(sizes.width.split(" "), [
    "w-3/4",
    `max-w-${measures.width.most / measures.unit}`,
  ]);
  assert.equal(measures.width.share, 75);
  // The cap is written in the unit, not in pixels.
  assert.equal(
    sizes.height,
    `max-h-[calc(100dvh-(--spacing(${measures.room / measures.unit})))]`,
  );
  assert.equal(sizes.heightFull, sizes.height.replace("max-h-", "h-"));
  assert.doesNotMatch(source, /\d+px/);
  for (const side of ["left", "right"] as const) {
    assert.ok(place[side].includes("w-3/4"), side);
    assert.ok(
      place[side].includes(`max-w-${measures.width.most / measures.unit}`),
      side,
    );
    assert.ok(place[side].includes("inset-y-0"), side);
  }
  for (const side of ["top", "bottom"] as const) {
    assert.ok(place[side].includes(sizes.height), side);
    assert.ok(place[side].includes(`${side}-0`), side);
  }
  assert.equal(pixels(sizes.room), measures.padding);
  assert.match(content, new RegExp(` gap-${measures.gap / measures.unit} `));
  // The Drawer reads the same measures and the same classes, which its own tests hold.
});

test("a sheet at the top or the bottom is as wide as the window and at most 640 pixels, in the middle of its edge", () => {
  // It reaches a pixel past each side of its window, so its two side lines stand out of sight
  // where it is as wide as the window, and the margins put it in the middle where it is not.
  assert.deepEqual(sizes.span.split(" "), [
    "-inset-x-px",
    "mx-auto",
    `max-w-${measures.span / measures.unit}`,
    "border-x",
  ]);
  assert.equal(measures.span, 640);
  for (const side of ["top", "bottom"] as const) {
    for (const name of sizes.span.split(" ")) {
      assert.ok(place[side].includes(name), `${side} ${name}`);
    }
    // No column stands inside the surface: the room at its sides is the plain one.
    assert.ok(
      room[side].every((name) => !name.startsWith("px-")),
      side,
    );
  }
  // A sheet at the side keeps its own width, and touches its edge of the window.
  for (const side of ["left", "right"] as const) {
    assert.ok(!place[side].includes("mx-auto"), side);
    assert.ok(!place[side].includes("border-x"), side);
  }
});

test("the strong line runs along every edge that faces the page, and the corner stands on the edge across from the window's", () => {
  const facing = { top: "b", right: "l", bottom: "t", left: "r" } as const;
  for (const side of sides) {
    const lines = place[side].filter((name) => /^border-[trblxy]$/.test(name));
    // At the top and the bottom the two sides face the page too, on a window wider than it.
    const atEdge = side === "top" || side === "bottom";
    assert.deepEqual(
      lines,
      atEdge
        ? [`border-${facing[side]}`, "border-x"]
        : [`border-${facing[side]}`],
      side,
    );
    // The corner is the control's, on the two ends of the edge that faces the page.
    assert.deepEqual(
      place[side].filter((name) => name.includes("rounded-")),
      [`rounded-${facing[side]}-control`],
      side,
    );
  }
  assert.doesNotMatch(content, /"[^"]*\bborder\b(?!-)[^"]*"/);
  for (const side of sides) {
    assert.ok(!place[side].includes("border"), side);
  }
});

test("the sheet keeps clear of the home bar at the bottom and of the notch at the top", () => {
  const padding = measures.padding / measures.unit;
  assert.equal(
    sizes.homeBar,
    `pb-[calc(--spacing(${padding})+env(safe-area-inset-bottom))]`,
  );
  assert.equal(
    sizes.notch,
    `pt-[calc(--spacing(${padding})+env(safe-area-inset-top))]`,
  );
  // The sides are the full height, so they reach both.
  for (const side of ["bottom", "left", "right"] as const) {
    assert.ok(room[side].includes(sizes.homeBar), side);
  }
  for (const side of ["top", "left", "right"] as const) {
    assert.ok(room[side].includes(sizes.notch), side);
  }
  assert.ok(!room.top.includes(sizes.homeBar));
  assert.ok(!room.bottom.includes(sizes.notch));
  // The room is 24 pixels first, so the longer ones after it win.
  for (const side of sides) {
    assert.equal(room[side][0], sizes.room, side);
  }
});

test("the sheet fades and moves 16 pixels from its edge, in the time of every layer", () => {
  assert.ok(motion.includes("transition-[opacity,translate]"));
  assert.ok(motion.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.equal(measures.motion, menuMeasures.motion);
  assert.ok(motion.includes("motion-reduce:transition-none"));
  assert.ok(motion.includes("data-starting-style:opacity-0"));
  assert.ok(motion.includes("data-ending-style:opacity-0"));
  const step = measures.travel / measures.unit;
  const away = {
    top: `-translate-y-${step}`,
    right: `translate-x-${step}`,
    bottom: `translate-y-${step}`,
    left: `-translate-x-${step}`,
  } as const;
  for (const side of sides) {
    for (const phase of ["starting", "ending"]) {
      assert.ok(
        motion.includes(
          `data-[side=${side}]:data-${phase}-style:${away[side]}`,
        ),
        `${side} ${phase}`,
      );
    }
  }
  // Only opacity and translate move.
  assert.doesNotMatch(source, /\b(?:scale|rotate|transform)-/);
});

test("the close button is the Dialog's: the look and the corner of the layer, named by its label", () => {
  assert.match(content, /hasCloseButton = true/);
  assert.match(content, /closeLabel = "Close"/);
  assert.match(content, /aria-label=\{closeLabel\}/);
  assert.match(
    content,
    /<Button \{\.\.\.closeButtonLook\} className=\{layerClasses\.close\} \/>/,
  );
  assert.match(content, /<IconClose \/>/);
  assert.doesNotMatch(content, /variant="ghost"|size="icon-small"/);
  // The size and the corner are the Dialog's measures, read, not typed.
  assert.equal(measures.close, dialogMeasures.close);
  assert.equal(measures.closeClearance, dialogMeasures.closeClearance);
  assert.match(
    button,
    new RegExp(`"icon-small": "size-${measures.close.size / measures.unit} `),
  );
  assert.equal(closeButtonLook.size, "icon-small");
  assert.deepEqual(layerClasses.close.split(" ").toSorted(), [
    "absolute",
    `end-${measures.close.room / measures.unit}`,
    `top-${measures.close.room / measures.unit}`,
  ]);
});

test("the head keeps clear of the close button by the layer's own class, told by data-close-button", () => {
  assert.match(
    content,
    /data-close-button=\{hasCloseButton \? "" : undefined\}/,
  );
  assert.match(
    partSource("SheetHeader"),
    /classNames\(layerClasses\.header, className\)/,
  );
  assert.doesNotMatch(source, /group-has-data|group\/sheet/);
  assert.ok(layerClasses.surface.split(" ").includes("group/layer"));
  assert.ok(
    layerClasses.header
      .split(" ")
      .includes(
        `group-data-[close-button]/layer:pe-${measures.closeClearance / measures.unit}`,
      ),
  );
  assert.ok(
    measures.padding + measures.closeClearance >
      measures.close.room + measures.close.size,
  );
});

test("every layer stands at z-50, and the scrim stands only behind a fully modal sheet", () => {
  assert.ok(layerClasses.scrim.split(" ").includes("z-50"));
  assert.match(content, /className=\{layerClasses\.scrim\}/);
  assert.doesNotMatch(content, /scrim, "z-50"/);
  assert.match(content, /"fixed z-50 /);
  assert.match(content, /modal === true \?/);
  assert.match(partSource("Sheet"), /modal = true/);
  // `false` and "trap-focus" both draw no scrim, and the comments say so.
  assert.equal(source.match(/"trap-focus"/g)?.length, 2);
});

test("every attribute the classes read is one Base UI writes", () => {
  const dialog = function dialog(path: string) {
    return readFileSync(
      new URL(`../node_modules/@base-ui/react/dialog/${path}`, import.meta.url),
      "utf8",
    );
  };
  const common = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/utils/CommonPopupDataAttributes.d.ts",
      import.meta.url,
    ),
    "utf8",
  );
  assert.match(common, /startingStyle = "data-starting-style"/);
  assert.match(common, /endingStyle = "data-ending-style"/);
  for (const path of [
    "popup/DialogPopupDataAttributes.js",
    "backdrop/DialogBackdropDataAttributes.js",
  ]) {
    assert.match(dialog(path), /exports\.startingStyle = /, path);
    assert.match(dialog(path), /exports\.endingStyle = /, path);
  }
  assert.ok(motion.includes("data-starting-style:opacity-0"));
  assert.ok(motion.includes("data-ending-style:opacity-0"));
});

test("the content passes its container to the portal, so a figure can hold it open", () => {
  assert.match(content, /<SheetPrimitive\.Portal container=\{container\}>/);
});

test("the sheet has no size prop, and its side is right by default", () => {
  assert.doesNotMatch(source, /\bsize\?:/);
  assert.match(content, /side = "right"/);
  assert.match(content, /data-side=\{side\}/);
});

test("the name and the words of the sheet reach AA on its ground in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    for (const role of ["ink", "muted-ink"]) {
      const ratio = contrastRatio(
        resolveColor(document, `role.${role}`).hex,
        ground,
      );
      assert.ok(ratio >= 4.5, `${theme} ${role}: ${ratio.toFixed(2)}`);
    }
  }
});

test("the close button in the ink reaches AA on its wash under the pointer in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const ink = resolveColor(document, "role.ink").hex;
    const ratio = contrastRatio(
      ink,
      mixOnto(ink, ground, strengths.quiet.percent / 100),
    );
    assert.ok(ratio >= 4.5, `${theme}: ${ratio.toFixed(2)}`);
  }
});

test("nothing in the sheet types a color, a shadow or an icon library", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(
    source,
    /\bshadow-|box-shadow|\bring-|lucide|backdrop-blur/,
  );
  // No dead selector of Radix or Vaul is left from ShadCN.
  assert.doesNotMatch(source, /data-\[state=|vaul|animate-|fade-in|slide-in/);
});
