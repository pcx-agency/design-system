import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio } from "../source/color-math.ts";
import { drawerMeasures as measures } from "../source/components/drawer-measures.ts";
import { layerClasses } from "../source/components/layer.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { sheetMeasures } from "../source/components/sheet-measures.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

// The classes of the drawer, read from its source: a test can't run the component itself.
const source = readFileSync(
  new URL("../source/components/drawer.tsx", import.meta.url),
  "utf8",
);

// The installed Base UI drawer, whose variables and attributes the classes name.
const baseUI = function baseUI(path: string) {
  return readFileSync(
    new URL(`../node_modules/@base-ui/react/drawer/${path}`, import.meta.url),
    "utf8",
  );
};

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

// What `sheetClasses` holds, by name, read from the file of the Sheet's classes.
const sheetSource = readFileSync(
  new URL("../source/components/sheet-classes.ts", import.meta.url),
  "utf8",
);
const [, sizesText = ""] =
  /export const sheetClasses = \{([^}]+)\}/.exec(sheetSource) ?? [];
const sizes = Object.fromEntries(
  [...sizesText.matchAll(/(\w+): "([^"]+)"/g)].map(
    ([, key = "", value = ""]) => [key, value],
  ),
) as Record<
  "width" | "height" | "heightFull" | "span" | "room" | "homeBar" | "notch",
  string
>;

const directions = ["down", "up", "left", "right"] as const;

// The classes of each direction in a named table of the source, with what it reads from
// `sheetClasses` written out.
const tableByDirection = function tableByDirection(name: string) {
  const [, table = ""] =
    new RegExp(`const ${name} = \\{([\\s\\S]+?)\\} as const`).exec(source) ??
    [];
  return Object.fromEntries(
    [...table.matchAll(/(\w+): (?:`([^`]*)`|"([^"]*)")/g)].map(
      ([, direction = "", text = "", plain = ""]) => [
        direction,
        (text || plain)
          .replaceAll(
            /\$\{sheetClasses\.(\w+)\}/g,
            (_, key: string) => sizes[key as keyof typeof sizes] ?? "",
          )
          .split(" ")
          .filter(Boolean),
      ],
    ),
  ) as Record<(typeof directions)[number], string[]>;
};

const content = partSource("DrawerContent");
const edge = tableByDirection("classesForEdge");
const room = tableByDirection("classesForRoom");
const besideHandle = tableByDirection("classesForHandleRoom");
const travel = classesOf("classesForPlaces");
const motion = classesOf("classesForMotion");
const scrim = classesOf("classesForScrimMotion");
const step = function step(pixels: number) {
  return pixels / measures.unit;
};

test("the drawer exports its eight parts, each with the type of its props", () => {
  const parts = [...source.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  assert.deepEqual(parts, [
    "Drawer",
    "DrawerTrigger",
    "DrawerClose",
    "DrawerContent",
    "DrawerHeader",
    "DrawerFooter",
    "DrawerTitle",
    "DrawerDescription",
  ]);
  assert.equal(parts.length, measures.parts);
  for (const name of parts) {
    const type = /[dfhlkb]$/.test(name) ? `PropsFor${name}` : `${name}Props`;
    assert.match(source, new RegExp(`^export type ${type}\\b`, "m"), name);
    assert.match(partSource(name), new RegExp(`\\b${type}\\b`), name);
  }
});

test("the body takes the corner of the drawer whole, its radius and its shape", () => {
  // With the radius alone, the squircle of the drawer cut what scrolled with a rounder corner.
  const body = content.slice(content.indexOf('data-slot="drawer-body"'));
  const [, classes = ""] = /classNames\(\s*"([^"]+)"/.exec(body) ?? [];
  assert.ok(classes.split(" ").includes("rounded-[inherit]"));
  assert.ok(classes.split(" ").includes("[corner-shape:inherit]"));
});

test("the drawer stands on Base UI's drawer, with its viewport, and adds no package", () => {
  assert.match(source, /from "@base-ui\/react\/drawer"/);
  assert.doesNotMatch(source, /vaul|from "\.\/dialog\.tsx"/);
  // Without the viewport, Base UI handles no swipe.
  assert.match(content, /<DrawerPrimitive\.Viewport/);
  assert.match(content, /<DrawerPrimitive\.Content/);
});

test("the directions are Base UI's, and down is the default", () => {
  const types = readFileSync(
    new URL(
      "../node_modules/@base-ui/react/utils/useSwipeDismiss.d.ts",
      import.meta.url,
    ),
    "utf8",
  );
  for (const direction of directions) {
    assert.match(types, new RegExp(`'${direction}'`), direction);
  }
  assert.match(
    baseUI("popup/DrawerPopupDataAttributes.d.ts"),
    /swipeDirection = "data-swipe-direction"/,
  );
  assert.match(partSource("Drawer"), /swipeDirection = "down"/);
});

test("every variable the classes read is one Base UI writes", () => {
  const popup = baseUI("popup/DrawerPopupCssVars.d.ts");
  const backdrop = baseUI("backdrop/DrawerBackdropCssVars.d.ts");
  for (const name of [
    "--drawer-swipe-movement-x",
    "--drawer-swipe-movement-y",
    "--drawer-snap-point-offset",
    "--drawer-swipe-strength",
  ]) {
    assert.ok(source.includes(`var(${name},`), name);
    assert.ok(popup.includes(`"${name}"`), name);
  }
  assert.ok(source.includes("var(--drawer-swipe-progress,0)"));
  assert.ok(backdrop.includes('"--drawer-swipe-progress"'));
});

test("only transform moves the drawer, and only as a translate, so Base UI's drag is never doubled", () => {
  assert.ok(motion.includes("transition-transform"));
  assert.ok(motion.includes("transform-(--drawer-rest)"));
  assert.ok(motion.includes("data-starting-style:transform-(--drawer-away)"));
  assert.ok(motion.includes("data-ending-style:transform-(--drawer-away)"));
  for (const value of travel) {
    assert.match(value, /:\[--drawer-(?:rest|away):translate3d\(/, value);
  }
  for (const direction of directions) {
    for (const name of ["rest", "away"]) {
      assert.ok(
        travel.some((value) =>
          value.startsWith(
            `data-[swipe-direction=${direction}]:[--drawer-${name}:`,
          ),
        ),
        `${direction} ${name}`,
      );
    }
  }
  // The translate property would add to the transform Base UI writes during a drag.
  assert.doesNotMatch(source, /\b-?translate-[xy]-|\bscale-|\brotate-|scale\(/);
});

test("the drawer slides its own length in an even number of milliseconds, with no bounce", () => {
  assert.equal(measures.slide % 2, 0);
  assert.ok(motion.includes(layout.durations.slide.utility));
  assert.equal(measures.slide, layout.durations.slide.milliseconds);
  assert.ok(
    motion.includes(
      "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*var(--transition-duration-slide))]",
    ),
  );
  // Tailwind's ease-out is a curve whose points all stay between nought and one, so the drawer
  // never passes its place and comes back.
  assert.ok(motion.includes("ease-out"));
  const tailwind = readFileSync(
    new URL("../node_modules/tailwindcss/theme.css", import.meta.url),
    "utf8",
  );
  const [, curve = ""] =
    /--ease-out: cubic-bezier\(([^)]+)\);/.exec(tailwind) ?? [];
  const points = curve.split(",").map(Number);
  assert.equal(points.length, 4);
  for (const point of points) {
    assert.ok(point >= 0 && point <= 1, curve);
  }
  assert.doesNotMatch(source, /cubic-bezier|ease-\[/);
  assert.ok(motion.includes("data-swiping:duration-0"));
  assert.ok(motion.includes("motion-reduce:transition-none"));
});

test("the scrim is the layer's, fades as the drawer is dragged, and stands only behind a modal drawer", () => {
  assert.match(
    content,
    /classNames\(\s*layerClasses\.scrim,\s*hasSnapPoints \? classesForScrimKept : classesForScrimMotion,\s*\)/,
  );
  assert.ok(layerClasses.scrim.split(" ").includes("z-50"));
  assert.doesNotMatch(content, /scrim, "z-50"/);
  assert.ok(scrim.includes("opacity-[calc(1-var(--drawer-swipe-progress,0))]"));
  assert.ok(scrim.includes("data-swiping:duration-0"));
  assert.ok(layerClasses.scrim.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
  assert.equal(measures.motion, menuMeasures.motion);
  // `false` and "trap-focus" both draw no scrim, and the comment says so.
  assert.match(source, /`false` or `"trap-focus"`\) draws no scrim/);
  assert.match(content, /modal === true \?/);
  assert.match(partSource("Drawer"), /modal = true/);
});

// The fault this names: Base UI counts the progress of a swipe from the full height, so a drawer
// at rest at half its height stood on no scrim at all.
test("a drawer with snap points keeps its scrim at every snap point", () => {
  const kept = classesOf("classesForScrimKept");
  assert.ok(!kept.some((name) => name.includes("--drawer-swipe-progress")));
  assert.ok(!kept.some((name) => name.startsWith("opacity-")));
  assert.ok(
    kept.includes(
      "data-ending-style:duration-[calc(var(--drawer-swipe-strength,1)*var(--transition-duration-slide))]",
    ),
  );
  // It still fades in and out with the layer's own scrim.
  assert.ok(layerClasses.scrim.includes("data-ending-style:opacity-0"));
  assert.ok(layerClasses.scrim.includes("data-starting-style:opacity-0"));
});

test("the surface, the head, the name, the words and the footer are the layer's", () => {
  for (const key of [
    "surface",
    "header",
    "title",
    "description",
    "footer",
  ] as const) {
    assert.match(source, new RegExp(`layerClasses\\.${key}\\b`), key);
    assert.ok(!source.includes(`"${layerClasses[key]}"`), key);
  }
  for (const typed of ["bg-scrim", " bg-ground ", "text-heading"]) {
    assert.ok(!source.includes(typed), typed);
  }
});

test("the actions stand at the foot, at least 32 pixels under the last block", () => {
  const footer = partSource("DrawerFooter");
  const [, own = ""] = /layerClasses\.footer, "([^"]+)"/.exec(footer) ?? [];
  const classes = own.split(" ");
  // The footer takes the room that is left, so it stands at the foot of a tall drawer.
  assert.ok(classes.includes("mt-auto"));
  // Its own room on top and the gap of the body make the room over the actions.
  const ownRoom = classes.find((name) => name.startsWith("pt-")) ?? "";
  const gap = /flex min-h-0 flex-1 flex-col (gap-\d+) /.exec(source)?.[1] ?? "";
  const pixelsOf = function pixelsOf(name: string) {
    return Number(name.slice(name.lastIndexOf("-") + 1)) * measures.unit;
  };
  assert.equal(pixelsOf(gap), measures.gap);
  assert.equal(pixelsOf(ownRoom) + pixelsOf(gap), measures.footerRoom);
  assert.equal(measures.footerRoom, sheetMeasures.footerRoom);
  assert.equal(measures.footerRoom, 2 * measures.gap);
});

test("the strong line runs along every edge that faces the page, and the corner stands on the edge across from the window's", () => {
  const facing = { down: "t", up: "b", left: "r", right: "l" } as const;
  for (const direction of directions) {
    const own = edge[direction];
    // At the top and the bottom the two sides face the page too, on a window wider than it.
    const atEdge = direction === "down" || direction === "up";
    assert.deepEqual(
      own.filter((name) => /^border-[trblxy]$/.test(name)),
      atEdge
        ? [`border-${facing[direction]}`, "border-x"]
        : [`border-${facing[direction]}`],
      direction,
    );
    assert.deepEqual(
      own.filter((name) => name.includes("rounded-")),
      [`rounded-${facing[direction]}-control`],
      direction,
    );
    assert.ok(!own.includes("border"), direction);
  }
});

test("the measures are the Sheet's, and the classes read the Sheet's sizes", () => {
  assert.equal(measures.width, sheetMeasures.width);
  assert.equal(measures.room, sheetMeasures.room);
  assert.equal(measures.padding, sheetMeasures.padding);
  assert.equal(measures.gap, sheetMeasures.gap);
  assert.match(
    source,
    /import \{ sheetClasses \} from "\.\/sheet-classes\.ts"/,
  );
  assert.match(source, /sheetClasses\.width/);
  assert.match(source, /sheetClasses\.height\b/);
  assert.doesNotMatch(source, /max-w-96|calc\(100dvh/);
  for (const direction of ["left", "right"] as const) {
    assert.ok(edge[direction].includes("w-3/4"));
    assert.ok(edge[direction].includes(`max-w-${step(measures.width.most)}`));
    assert.ok(edge[direction].includes("inset-y-0"));
  }
  assert.equal(measures.width.share, 75);
  for (const direction of ["down", "up"] as const) {
    assert.ok(edge[direction].includes(sizes.height), direction);
  }
  // The room is the Sheet's: the cap in the unit, and with snap points the full height of it.
  assert.equal(
    sizes.height,
    `max-h-[calc(100dvh-(--spacing(${step(measures.room)})))]`,
  );
  assert.match(
    content,
    /hasSnapPoints && \(direction === "down" \|\| direction === "up"\)/,
  );
  assert.match(content, /\? sheetClasses\.heightFull/);
  assert.ok(room.down.includes(`p-${step(measures.padding)}`));
  assert.match(content, new RegExp(` gap-${step(measures.gap)} `));
  // The words scroll inside the drawer.
  assert.match(content, /min-h-0 flex-1 flex-col gap-\d+ overflow-y-auto/);
});

test("a drawer at the top or the bottom is as wide as the Sheet there: the window, at most 640 pixels", () => {
  assert.equal(measures.span, sheetMeasures.span);
  assert.equal(measures.span, 640);
  for (const direction of ["down", "up"] as const) {
    for (const name of sizes.span.split(" ")) {
      assert.ok(edge[direction].includes(name), `${direction} ${name}`);
    }
    // No column stands inside the drawer: the room at its sides is the plain one.
    assert.ok(
      room[direction].every((name) => !name.startsWith("px-")),
      direction,
    );
  }
  assert.ok(edge.down.includes("bottom-0"));
  assert.ok(edge.up.includes("top-0"));
  // A drawer at the side keeps its own width, and touches its edge of the window.
  for (const direction of ["left", "right"] as const) {
    assert.ok(!edge[direction].includes("mx-auto"), direction);
    assert.ok(!edge[direction].includes("border-x"), direction);
  }
  // The width is the Sheet's class, read and not typed again.
  assert.match(source, /sheetClasses\.span/);
  assert.doesNotMatch(source, /max-w-\d|mx-auto/);
});

test("the drawer keeps clear of the home bar at the bottom and of the notch at the top", () => {
  for (const direction of ["down", "left", "right"] as const) {
    assert.ok(room[direction].includes(sizes.homeBar), direction);
  }
  for (const direction of ["up", "left", "right"] as const) {
    assert.ok(room[direction].includes(sizes.notch), direction);
  }
  assert.ok(!room.down.includes(sizes.notch));
  assert.ok(!room.up.includes(sizes.homeBar));
  for (const direction of directions) {
    assert.equal(room[direction][0], sizes.room, direction);
  }
});

test("the handle is a short line in the strong line, hidden from screen readers, only at the top or the bottom", () => {
  assert.match(content, /hasHandle = true/);
  const [, band = ""] =
    /data-slot="drawer-handle"\s+aria-hidden="true"\s+className="([^"]+)"/.exec(
      content,
    ) ?? [];
  const classes = band.split(" ");
  assert.ok(classes.includes(`h-${step(measures.handle.band)}`));
  // The band and the room of the body beside it are the room of that edge.
  assert.equal(measures.handle.band + measures.bodyRoom, measures.padding);
  for (const direction of ["left", "right"]) {
    assert.ok(
      classes.includes(
        `group-data-[swipe-direction=${direction}]/drawer:hidden`,
      ),
    );
  }
  assert.ok(
    classes.includes("group-data-[swipe-direction=up]/drawer:order-last"),
  );
  assert.match(
    content,
    new RegExp(
      `<span className="h-${step(measures.handle.height)} w-${step(measures.handle.width)} rounded-pill bg-strong-line" />`,
    ),
  );
  // Beside the handle, the body keeps its part of the room inside its scroll box, so a focus
  // outline there is never cut off.
  assert.deepEqual(besideHandle, {
    down: [`pt-${step(measures.bodyRoom)}`],
    up: [`pb-${step(measures.bodyRoom)}`],
    left: [],
    right: [],
  });
  assert.match(content, /hasHandle \? classesForHandleRoom\[direction\] : ""/);
});

test("the ground reaches past the edge, so a drag past the open place shows no page", () => {
  const bleed = classesOf("classesForBleed");
  assert.ok(bleed.includes("after:bg-ground"));
  assert.ok(
    bleed.includes(
      `data-[swipe-direction=down]:after:h-${step(measures.bleed)}`,
    ),
  );
  assert.ok(
    bleed.includes(
      `data-[swipe-direction=left]:after:w-${step(measures.bleed)}`,
    ),
  );
  // At the top and the bottom the band is as wide as the drawer with its two side lines, and
  // carries them on.
  assert.ok(bleed.includes("after:border-strong-line"));
  for (const direction of ["down", "up"] as const) {
    for (const name of ["-inset-x-px", "border-x"]) {
      assert.ok(
        bleed.includes(`data-[swipe-direction=${direction}]:after:${name}`),
        `${direction} ${name}`,
      );
    }
  }
});

test("every layer stands at z-50, and a drawer that is not modal leaves the page free to press", () => {
  assert.match(content, /"pointer-events-none fixed inset-0 z-50"/);
  assert.match(content, /"group\/drawer pointer-events-auto fixed /);
});

test("the content passes its container to the portal, so a figure can hold it open", () => {
  assert.match(content, /<DrawerPrimitive\.Portal container=\{container\}>/);
});

test("the drawer has no size prop", () => {
  assert.doesNotMatch(source, /\bsize\?:|\bsize=/);
});

test("the name and the words of the drawer reach AA on its ground in both themes", () => {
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

test("nothing in the drawer types a color, a shadow or an icon library", () => {
  assert.doesNotMatch(source, /#[\da-fA-F]{3,8}\b/);
  assert.doesNotMatch(source, /\b(?:rgb|rgba|hsl|hsla|oklch|oklab)\(/);
  assert.doesNotMatch(
    source,
    /\bshadow-|box-shadow|\bring-|lucide|backdrop-blur|brightness/,
  );
  // No dead selector of Radix or Vaul is left from ShadCN.
  assert.doesNotMatch(
    source,
    /data-\[state=|vaul-drawer|animate-|fade-in|slide-in/,
  );
});
