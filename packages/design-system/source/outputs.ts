// Everything the generator writes, computed in memory: the raw token files, the Tailwind CSS
// theme and the data modules the website reads. The tests compare it with the files on disk.

import colors from "tailwindcss/colors";

import { codePieces, editorTheme } from "./code-theme.ts";
import {
  channelsFromHex,
  contrastRatio,
  hexFromOklch,
  mixOnto,
  wcagLevel,
  toOklch,
} from "./color-math.ts";
import type { Channels, ContrastLevel } from "./color-math.ts";
import {
  breakpointCss,
  breakpoints,
  continuousScale,
  cornerSides,
  durations,
  focusRoom,
  frameMeasures,
  frameWidth,
  layoutDocument,
  lineMeasures,
  measureAt,
  radii,
  radiusCss,
  spaces,
  tailwindcssTokens,
  spaceUnit,
} from "./layout.ts";
import { constructLogo, logoFile } from "./logo.ts";
import { pairGroups, pairsRefused, usageRatio } from "./pairs.ts";
import type { Pair } from "./pairs.ts";
import { recipes, steps } from "./recipes.ts";
import type { Recipe, Step } from "./recipes.ts";
import { statusWash, statuses } from "./statuses.ts";
import { strengths } from "./strengths.ts";
import { tailwindcssVersion } from "./tailwind.ts";
import {
  mergeDocuments,
  aliasTarget,
  parseTokenFile,
  resolveColor,
  tokenAt,
} from "./tokens.ts";
import type { Color, Group } from "./tokens.ts";
import {
  families,
  familyCss,
  leadings,
  letterSpacingCss,
  letterSpacingEm,
  lineHeightCss,
  lineHeightPixels,
  typeMeasures,
  sizeCss,
  textStyles,
  trackings,
  typographyDocument,
  weights,
} from "./typography.ts";
import { extensionKey } from "./values.ts";

const packageRoot = new URL("../", import.meta.url);

export const themes = ["dark", "light"] as const;
export type Theme = (typeof themes)[number];

/* The raw tier */

// The hex code of every step of a scale: the brand code at its anchor, an override where one
// is set, and otherwise the reference curve turned and stretched to meet the brand code.
export const scaleFor = function scaleFor(
  recipe: Recipe,
): Record<Step, string> {
  const anchorIndex = steps.indexOf(recipe.anchor);
  const [lightness, chroma, hue] = toOklch(channelsFromHex(recipe.code));
  const chromaAtAnchor = recipe.curve.chroma[anchorIndex] ?? chroma;
  const hueAtAnchor = recipe.curve.hue[anchorIndex] ?? hue;
  const chromaFactor = chroma / chromaAtAnchor;
  const hueShift = hue - hueAtAnchor;
  const scale = {} as Record<Step, string>;
  steps.forEach((step, index) => {
    const override = recipe.overrides[step];
    if (step === recipe.anchor) {
      scale[step] = recipe.code;
    } else if (override) {
      scale[step] = override;
    } else {
      scale[step] = hexFromOklch([
        recipe.curve.lightness[index] ?? lightness,
        (recipe.curve.chroma[index] ?? 0) * chromaFactor,
        ((recipe.curve.hue[index] ?? 0) + hueShift + 360) % 360,
      ]);
    }
  });
  return scale;
};

const round = function round(value: number, places: number): number {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
};

export const colorTokens = function colorTokens(): Group {
  const document: Group = {
    $description:
      "The raw tier: a scale of shades for each brand color. Generated from source/recipes.ts by scripts/generate.ts. Edit the recipe, never this file.",
  };
  for (const recipe of recipes) {
    const scale = scaleFor(recipe);
    const group: Group = {
      $type: "color",
      $description: `${recipe.name}. The brand code sits at ${recipe.anchor}.`,
      $extensions: {
        [extensionKey]: {
          name: recipe.name,
          anchor: recipe.anchor,
          rank: recipe.rank,
          role: recipe.role,
        },
      },
    };
    for (const step of steps) {
      const hex = scale[step];
      group[String(step)] = {
        $value: {
          colorSpace: "srgb",
          components: channelsFromHex(hex).map((value) => round(value, 4)),
          hex: hex.toLowerCase(),
        },
      };
    }
    document[recipe.key] = group;
  }
  return document;
};

// Tailwind writes OKLCH with lightness in percent. This returns lightness from zero to one, chroma
// and hue.
const parseOklch = function parseOklch(text: string): Channels {
  const match = /^oklch\(([\d.]+)%\s+([\d.]+)\s+([\d.]+)\)$/.exec(text.trim());
  if (!match) {
    throw new Error(`Tailwind gave a color this script can't read: ${text}`);
  }
  return [round(Number(match[1]) / 100, 6), Number(match[2]), Number(match[3])];
};

// Slate, read from the installed tailwindcss package, so its values are never typed here.
export const slateTokens = function slateTokens(): Group {
  const group: Group = {
    $type: "color",
    $description: `Tailwind's Slate, copied from tailwindcss ${tailwindcssVersion()}. In CSS, use Tailwind's own variables.`,
    $extensions: { [extensionKey]: { name: "Slate", source: "tailwindcss" } },
  };
  for (const step of steps) {
    const oklch = parseOklch(colors.slate[step]);
    group[String(step)] = {
      $value: {
        colorSpace: "oklch",
        components: [...oklch],
        hex: hexFromOklch(oklch).toLowerCase(),
      },
    };
  }
  return {
    $description:
      "Generated by scripts/generate.ts from the installed tailwindcss package. Never edit it by hand.",
    slate: group,
  };
};

export const themeDocument = function themeDocument(theme: Theme): Group {
  return mergeDocuments(
    colorTokens(),
    slateTokens(),
    parseTokenFile(new URL(`tokens/theme-${theme}.tokens.json`, packageRoot)),
  );
};

export const roleNames = function roleNames(): string[] {
  const document = themeDocument("dark");
  return Object.keys(document.role as Group).filter(
    (name) => !name.startsWith("$"),
  );
};

/* Names and CSS values */

const familyNames = new Map<string, string>([
  ...recipes.map((recipe): [string, string] => [recipe.key, recipe.name]),
  ["slate", "Slate"],
]);

const anchors = new Map<string, number>(
  recipes.map((recipe): [string, number] => [recipe.key, recipe.anchor]),
);

// "Deep Tech Purple" for a brand code, "Deep Tech Purple 300" or "Slate 50" for any other step.
export const displayName = function displayName(path: string): string {
  const [family = "", step = ""] = path.split(".");
  const name = familyNames.get(family) ?? family;
  return anchors.get(family) === Number(step) ? name : `${name} ${step}`;
};

const variableFor = function variableFor(path: string): string {
  return `--color-${path.split(".").join("-")}`;
};

const percentOf = function percentOf(alpha: number): string {
  return `${round(alpha * 100, 2)}%`;
};

// The CSS value of a role. Raw tokens are read through their Tailwind theme variables.
const cssValue = function cssValue(color: Color): string {
  const isRaw = familyNames.has(color.origin.path.split(".")[0] ?? "");
  if (isRaw) {
    const variable = `var(${variableFor(color.origin.path)})`;
    return color.alpha === 1
      ? variable
      : `color-mix(in srgb, ${variable} ${percentOf(color.alpha)}, transparent)`;
  }
  const [red, green, blue] = channelsFromHex(color.hex).map((value) =>
    Math.round(value * 255),
  );
  return color.alpha === 1
    ? color.hex
    : `rgb(${red} ${green} ${blue} / ${round(color.alpha, 4)})`;
};

/* The Tailwind CSS theme */

export const themeCss = function themeCss(): string {
  const lines: string[] = [
    "/* Generated by scripts/generate.ts from the tokens. Edit the tokens, then run `pnpm generate`. */",
    "/* Slate stays Tailwind's: the roles read its variables, so tailwindcss must be imported first. */",
    "",
    "/* The data modules paint with these variables and utilities, so Tailwind must keep every one they name. */",
    '@source "./color.ts";',
    '@source "./typography.ts";',
    '@source "./layout.ts";',
    "",
    '@custom-variant dark (&:where([data-theme="dark"], [data-theme="dark"] *));',
    '@custom-variant light (&:where([data-theme="light"], [data-theme="light"] *));',
    "",
    "/* The raw tier: the four brand scales. */",
    "@theme static {",
  ];
  for (const recipe of recipes) {
    const scale = scaleFor(recipe);
    for (const step of steps) {
      lines.push(`  ${variableFor(`${recipe.key}.${step}`)}: ${scale[step]};`);
    }
  }
  // White and black are no colors of the brand: the ground and the ink of each theme stand for
  // them, so a class such as bg-white or text-black draws nothing.
  lines.push("  --color-white: initial;", "  --color-black: initial;");
  lines.push(
    "}",
    "",
    "/* The role tier: utilities such as bg-ground, text-ink and border-line. */",
    "@theme inline {",
  );
  const roles = roleNames();
  for (const role of roles) {
    lines.push(`  --color-${role}: var(--role-${role});`);
  }
  lines.push(
    "}",
    "",
    "/* The roles of each theme. They stand in the theme layer, so a utility can set a role on the element that names the theme too. */",
    "@layer theme {",
  );
  for (const theme of themes) {
    const document = themeDocument(theme);
    const selector =
      theme === "dark"
        ? '  :root,\n  [data-theme="dark"] {'
        : `  [data-theme="${theme}"] {`;
    if (theme !== themes[0]) {
      lines.push("");
    }
    lines.push(selector, `    color-scheme: ${theme};`);
    for (const role of roles) {
      lines.push(
        `    --role-${role}: ${cssValue(resolveColor(document, `role.${role}`))};`,
      );
    }
    lines.push("  }");
  }
  lines.push(
    "}",
    "",
    "/* A field that stays dark or light in every theme names itself, so the focus outline inside takes the shade that can be seen on it. */",
    "@utility on-dark-field {",
    "  --role-focus: var(--role-focus-on-dark);",
    "}",
    "@utility on-light-field {",
    "  --role-focus: var(--role-focus-on-light);",
    "}",
  );
  lines.push(
    "",
    "/* The strengths of a color, named after the slash of a color utility, as in bg-ink/quiet. */",
    "@theme static {",
    ...Object.entries(strengths).map(
      ([key, strength]) => `  --opacity-${key}: ${strength.percent}%;`,
    ),
    "}",
  );
  lines.push("", ...typographyCss(), "", ...layoutCss());
  return `${lines.join("\n")}\n`;
};

/* Typography in the Tailwind CSS theme */

const typographyCss = function typographyCss(): string[] {
  const document = typographyDocument();
  const [pageFamily] = families(document);
  const lines: string[] = [
    "/* Typography: the families, the weights and one utility per text style, such as text-title. */",
    "@theme static {",
  ];
  for (const family of families(document)) {
    lines.push(`  --font-${family.key}: ${familyCss(family)};`);
  }
  // Only the weights the typeface ships stand, so a default of Tailwind such as font-semibold
  // or font-normal can't slip in beside them.
  lines.push("  --font-weight-*: initial;");
  for (const weight of weights(document)) {
    lines.push(
      `  --font-weight-${weight.key}: ${weight.alias === null ? weight.value : `var(--font-weight-${weight.alias})`};`,
    );
  }
  // Only the sizes of the type scale stand, so a default of Tailwind such as text-sm or text-lg
  // can't slip in beside them.
  lines.push("  --text-*: initial;");
  for (const style of textStyles(document)) {
    const name = `--text-${style.key}`;
    lines.push(
      `  ${name}: ${sizeCss(style)};`,
      `  ${name}--line-height: ${lineHeightCss(style)};`,
      `  ${name}--letter-spacing: ${letterSpacingCss(style)};`,
      `  ${name}--font-weight: var(--font-weight-${style.weight});`,
    );
  }
  // The measures of a line, the line height and the letter spacing beside the styles, each a
  // utility of Tailwind, such as max-w-measure, leading-marked and tracking-headline.
  for (const value of [
    ...typeMeasures(document),
    ...leadings(document),
    ...trackings(document),
  ]) {
    lines.push(`  ${value.variable}: ${value.css};`);
  }
  lines.push("}");
  // Tailwind gives a text utility no family, so a style in another family than the page adds it
  // here.
  for (const style of textStyles(document)) {
    if (style.family !== pageFamily?.key) {
      lines.push(
        "",
        `@utility text-${style.key} {`,
        `  font-family: var(--font-${style.family});`,
        "}",
      );
    }
  }
  return lines;
};

/* Layout in the Tailwind CSS theme */

// The continuous corners. Tailwind makes each rounded utility from its radius in the theme: the
// whole box, and each side and single corner of it. The utilities here add the shape to every
// one of them, and the corner of a shape that sits inside another.
const cornerCss = function cornerCss(document: Group): string[] {
  const continuous = radii(document).filter((radius) => radius.isContinuous);
  if (continuous.length === 0) {
    return [];
  }
  const css = [
    "",
    "/* Continuous corners: where the browser can draw a squircle, these corners take that shape.",
    "   A squircle is set larger than a round corner to look as round, so the radius grows there.",
    "   Every other browser draws the round corner. */",
    ":root {",
    "  --corner-scale: 1;",
    "}",
    "",
    "@supports (corner-shape: squircle) {",
    "  :root {",
    `    --corner-scale: ${continuousScale};`,
    "  }",
    "}",
  ];
  for (const radius of continuous) {
    css.push(
      "",
      `@utility rounded-${radius.key} {`,
      "  corner-shape: squircle;",
      "}",
    );
  }
  css.push(
    "",
    "/* One side or one corner: Tailwind rounds it with the same radius, which has grown, so it",
    "   takes the shape too, and rounded-t-control looks as round as rounded-control. The shape",
    "   is set on the whole box: a corner with no radius draws none. */",
  );
  for (const radius of continuous) {
    for (const side of cornerSides) {
      css.push(
        `@utility rounded-${side}-${radius.key} {`,
        "  corner-shape: squircle;",
        "}",
        "",
      );
    }
  }
  css.pop();
  css.push(
    "",
    "/* Nested corners: a corner inside another takes the radius of the outer one, less the room",
    "   between the two, in steps of space. So rounded-field-in-4 is the corner of a shape that",
    "   sits 16 pixels inside a field corner. */",
  );
  for (const radius of continuous) {
    css.push(
      `@utility rounded-${radius.key}-in-* {`,
      `  border-radius: max(0px, calc(var(--radius-${radius.key}) - var(--spacing) * --value(number)));`,
      "  corner-shape: squircle;",
      "}",
      "",
    );
  }
  css.pop();
  return css;
};

const layoutCss = function layoutCss(): string[] {
  const document = layoutDocument();
  const widths = breakpoints(document);
  const measures = frameMeasures(document);
  const css: string[] = [
    "/* Layout: the widths where the layout changes, the frame, the corners, the lines, the room of the focus outline and the times of motion. */",
    "/* These widths replace Tailwind's breakpoints: two sets in two units would sort badly. */",
    "@theme static {",
    "  --breakpoint-*: initial;",
  ];
  for (const breakpoint of widths) {
    css.push(`  --breakpoint-${breakpoint.key}: ${breakpointCss(breakpoint)};`);
  }
  css.push(`  --container-frame: ${frameWidth(document)}px;`);
  for (const radius of radii(document)) {
    css.push(`  --radius-${radius.key}: ${radiusCss(radius)};`);
  }
  for (const line of lineMeasures(document)) {
    css.push(`  --line-${line.key}: ${line.pixels}px;`);
  }
  // The room of the focus outline as utilities of Tailwind: outline-offset-focus outside a
  // part, and an inset such as outline-offset-focus-in-2, which stands 2 pixels inside it.
  const room = focusRoom(document);
  css.push(`  --outline-offset-focus: ${room.offset}px;`);
  for (const inset of room.insets) {
    css.push(`  --outline-offset-focus-in-${inset.key}: -${inset.pixels}px;`);
  }
  // Each time of motion is a utility of Tailwind, such as duration-motion.
  for (const duration of durations(document)) {
    css.push(
      `  --transition-duration-${duration.key}: ${duration.milliseconds}ms;`,
    );
  }
  css.push(
    "}",
    "",
    "/* The measures of the frame as utilities, such as px-frame-padding and h-frame-bar. */",
    "@theme inline {",
  );
  for (const measure of measures) {
    css.push(`  --spacing-frame-${measure.key}: var(--frame-${measure.key});`);
  }
  css.push("}", "", ":root {");
  for (const measure of measures) {
    css.push(`  --frame-${measure.key}: ${measure.pixels}px;`);
  }
  css.push("}", ...cornerCss(document));
  // The widest width first, so a narrower one wins where two of them match.
  const widestFirst = [...widths].sort(
    (first, second) => second.upTo - first.upTo,
  );
  for (const breakpoint of widestFirst) {
    const changed = measures.flatMap((measure) =>
      measure.changes
        .filter((change) => change.breakpoint === breakpoint.key)
        .map((change) => `    --frame-${measure.key}: ${change.pixels}px;`),
    );
    if (changed.length > 0) {
      css.push(
        "",
        `@media (width < ${breakpointCss(breakpoint)}) {`,
        "  :root {",
        ...changed,
        "  }",
        "}",
      );
    }
  }
  return css;
};

/* The data module */

export type Shade = {
  step: number;
  token: string;
  hex: string;
  css: string;
  isAnchor: boolean;
  // The ink that reads on this shade: Slate 950 on light shades, Slate 50 on dark ones.
  ink: string;
};

const describeSwatch = function describeSwatch(path: string, document: Group) {
  const color = resolveColor(document, path);
  return {
    token: path.split(".").join("-"),
    name: displayName(path),
    hex: color.hex,
    css: `var(${variableFor(path)})`,
  };
};

const aliasPath = function aliasPath(reference: string): string {
  const path = aliasTarget(reference);
  if (path === null) {
    throw new Error(`Not an alias: ${reference}`);
  }
  return path;
};

export type PairMeasure = {
  text: ReturnType<typeof describeSwatch>;
  ground: ReturnType<typeof describeSwatch>;
  ratio: number;
  level: ContrastLevel;
};

export const measurePair = function measurePair(
  pair: Pair,
  document: Group,
): PairMeasure {
  const text = describeSwatch(aliasPath(pair.text), document);
  const ground = describeSwatch(aliasPath(pair.ground), document);
  const ratio = contrastRatio(text.hex, ground.hex);
  return { text, ground, ratio: round(ratio, 2), level: wcagLevel(ratio) };
};

const scaleData = function scaleData(family: string, document: Group): Shade[] {
  const anchor = anchors.get(family) ?? null;
  const deepInk = resolveColor(document, "slate.950").hex;
  const paleInk = resolveColor(document, "slate.50").hex;
  return steps.map((step): Shade => {
    const path = `${family}.${step}`;
    const { hex } = resolveColor(document, path);
    // The ink with the higher contrast on this shade.
    const readableInk =
      contrastRatio(deepInk, hex) >= contrastRatio(paleInk, hex)
        ? "slate.950"
        : "slate.50";
    return {
      step,
      token: `${family}-${step}`,
      hex,
      css: `var(${variableFor(path)})`,
      isAnchor: anchor === step,
      ink: `var(${variableFor(readableInk)})`,
    };
  });
};

/* The statuses */

// The brand color a status takes in one theme. Its role must be an alias of the ink of a brand
// color, so a status is never a color of its own.
const statusRecipe = function statusRecipe(
  document: Group,
  role: string,
): Recipe {
  const target = aliasTarget(tokenAt(document, `role.${role}`).$value);
  const recipe = recipes.find(
    (candidate) => target === `role.${candidate.key}-ink`,
  );
  if (!recipe) {
    throw new Error(
      `The role ${role} must be an alias of the ink of a brand color.`,
    );
  }
  return recipe;
};

// The level of the letters of a status on the hardest ground they meet: the ground of the
// theme, or a wash of their own ink over it.
const statusLevel = function statusLevel(
  document: Group,
  role: string,
): ContrastLevel {
  const ink = resolveColor(document, `role.${role}`).hex;
  const ground = resolveColor(document, "role.ground").hex;
  return wcagLevel(
    Math.min(
      contrastRatio(ink, ground),
      contrastRatio(ink, mixOnto(ink, ground, statusWash)),
    ),
  );
};

export const statusData = function statusData() {
  const dark = themeDocument("dark");
  const light = themeDocument("light");
  const wash = Math.round(statusWash * 100);
  return statuses.map((status) => {
    const role = `${status.key}-ink`;
    const recipe = statusRecipe(dark, role);
    if (statusRecipe(light, role).key !== recipe.key) {
      throw new Error(
        `The role ${role} takes a different color in each theme.`,
      );
    }
    return {
      key: status.key,
      name: status.name,
      use: status.use,
      role,
      css: `var(--role-${role})`,
      color: { key: recipe.key, name: recipe.name },
      // The utilities a part paints a status with: its letters, its line, and the field behind.
      utilities: {
        ink: `text-${role}`,
        line: `border-${role}`,
        wash: `bg-${role}/${wash}`,
      },
      levels: {
        dark: statusLevel(dark, role),
        light: statusLevel(light, role),
      },
    };
  });
};

export const colorData = function colorData() {
  const document = themeDocument("dark");
  const brands = recipes.map((recipe) => ({
    key: recipe.key,
    name: recipe.name,
    rank: recipe.rank,
    role: recipe.role,
    code: recipe.code,
    anchor: recipe.anchor,
    token: `${recipe.key}-${recipe.anchor}`,
    css: `var(${variableFor(`${recipe.key}.${recipe.anchor}`)})`,
    shades: scaleData(recipe.key, document),
  }));
  const neutral = {
    key: "slate",
    name: "Slate",
    shades: scaleData("slate", document),
  };
  return {
    steps: [...steps],
    themes: [...themes],
    roles: roleNames(),
    brands,
    neutral,
    statuses: statusData(),
    pairs: {
      groups: pairGroups.map((group) => ({
        key: group.key,
        name: group.name,
        pairs: group.pairs.map((pair) => measurePair(pair, document)),
      })),
      refused: pairsRefused.map((pair) => measurePair(pair, document)),
    },
    usageRatio: usageRatio.map((entry) => {
      const path = aliasTarget(entry.color);
      return {
        name: entry.name,
        share: entry.share,
        css:
          path === null
            ? `var(--role-${entry.color})`
            : `var(${variableFor(path)})`,
        isRole: path === null,
      };
    }),
  };
};

/* The logo */

// The mark is built from its construction, so the data and the file hold the same shape.
export const logoData = function logoData() {
  const { viewBox, left, top, width, height, path } = constructLogo();
  return { viewBox, left, top, width, height, path };
};

// The lines of a code block that take a wash: an added line, a removed line and a highlighted
// one, each a quiet wash of its ink over the ground.
const codeWashes = ["success-ink", "error-ink", "note-ink"] as const;

// The pieces of the code theme, each with the shade it takes in each theme, its contrast on the
// ground, and the lowest contrast it meets, on the hardest wash of a marked line.
export const codeData = function codeData() {
  return codePieces.map((piece) => ({
    name: piece.name,
    role: piece.role,
    utility: piece.className,
    themes: Object.fromEntries(
      themes.map((theme) => {
        const document = themeDocument(theme);
        const swatch = describeSwatch(
          aliasPath(String(tokenAt(document, `role.${piece.role}`).$value)),
          document,
        );
        const ground = resolveColor(document, "role.ground").hex;
        const washes = codeWashes.map((role) =>
          mixOnto(
            resolveColor(document, `role.${role}`).hex,
            ground,
            strengths.quiet.percent / 100,
          ),
        );
        return [
          theme,
          {
            ...swatch,
            ratio: round(contrastRatio(swatch.hex, ground), 2),
            lowest: round(
              Math.min(
                ...[ground, ...washes].map((behind) =>
                  contrastRatio(swatch.hex, behind),
                ),
              ),
              2,
            ),
          },
        ];
      }),
    ) as Record<
      Theme,
      ReturnType<typeof describeSwatch> & { ratio: number; lowest: number }
    >,
  }));
};

export const colorModule = function colorModule(): string {
  const data = { ...colorData(), logo: logoData(), code: codeData() };
  return [
    "// Generated by scripts/generate.ts from the tokens. Edit the tokens, then run `pnpm generate`.",
    "",
    `export const color = ${JSON.stringify(data, null, 2)} as const;`,
    "",
    "export type ColorData = typeof color;",
    "",
  ].join("\n");
};

/* The typography data module */

// "Semi Bold" for semi-bold.
const nameFromKey = function nameFromKey(key: string): string {
  return key
    .split("-")
    .map((word) => `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(" ");
};

export const typographyData = function typographyData() {
  const document = typographyDocument();
  return {
    families: families(document).map((family) => ({
      ...family,
      css: `var(--font-${family.key})`,
    })),
    weights: weights(document).map((weight) => ({
      ...weight,
      name: nameFromKey(weight.key),
      utility: `font-${weight.key}`,
      css: `var(--font-weight-${weight.key})`,
    })),
    styles: textStyles(document).map((style) => ({
      key: style.key,
      name: style.name,
      description: style.description,
      utility: `text-${style.key}`,
      family: style.family,
      weight: style.weight,
      weightValue: style.weightValue,
      size: style.size,
      smallest: style.smallest,
      isFluid: style.smallest !== null,
      lineHeight: style.lineHeight,
      lineHeightPixels: lineHeightPixels(style),
      letterSpacingEm: letterSpacingEm(style),
      css: {
        fontSize: sizeCss(style),
        lineHeight: lineHeightCss(style),
        letterSpacing: letterSpacingCss(style),
      },
    })),
    measures: typeMeasures(document),
    leadings: leadings(document),
    trackings: trackings(document),
  };
};

export const typographyModule = function typographyModule(): string {
  return [
    "// Generated by scripts/generate.ts from the tokens. Edit the tokens, then run `pnpm generate`.",
    "",
    `export const typography = ${JSON.stringify(typographyData(), null, 2)} as const;`,
    "",
    "export type TypographyData = typeof typography;",
    "",
  ].join("\n");
};

/* The layout data module */

export const layoutData = function layoutData() {
  const document = layoutDocument();
  const unit = spaceUnit(document);
  const widths = breakpoints(document);
  const measures = frameMeasures(document);
  const room = focusRoom(document);
  return {
    unit,
    spaces: spaces(document).map((space) => {
      const units = space.pixels / unit;
      return {
        ...space,
        units,
        padding: `p-${units}`,
        gap: `gap-${units}`,
      };
    }),
    breakpoints: widths.map((breakpoint) => ({
      ...breakpoint,
      variant: `max-${breakpoint.key}`,
      // The frame in a window as wide as this width.
      frame: Object.fromEntries(
        measures.map((measure) => [
          measure.key,
          measureAt(measure, widths, breakpoint.key),
        ]),
      ),
    })),
    frame: {
      width: frameWidth(document),
      utility: "max-w-frame",
      measures: measures.map((measure) => ({
        key: measure.key,
        name: measure.name,
        description: measure.description,
        utility: measure.utility,
        pixels: measure.pixels,
        css: `var(--frame-${measure.key})`,
      })),
    },
    radii: radii(document).map((radius) => ({
      ...radius,
      utility: `rounded-${radius.key}`,
      // The utility for a corner inside this one. It takes the room between the two as a step of
      // space.
      nested: radius.isContinuous ? `rounded-${radius.key}-in` : null,
      css: `var(--radius-${radius.key})`,
    })),
    lines: lineMeasures(document).map((line) => ({
      ...line,
      css: `var(--line-${line.key})`,
    })),
    // The room of the focus outline, and each inset by its name, so a part's measures read one
    // as `focus.insets[2]`.
    focus: {
      offset: room.offset,
      utility: "outline-offset-focus",
      insets: Object.fromEntries(
        room.insets.map((inset) => [
          inset.key,
          { ...inset, utility: `outline-offset-focus-in-${inset.key}` },
        ]),
      ),
    },
    // The times of motion by their name, so a part's measures read one as `durations.motion`.
    durations: Object.fromEntries(
      durations(document).map((duration) => [
        duration.key,
        {
          ...duration,
          utility: `duration-${duration.key}`,
          css: `var(--transition-duration-${duration.key})`,
        },
      ]),
    ),
  };
};

export const layoutModule = function layoutModule(): string {
  return [
    "// Generated by scripts/generate.ts from the tokens. Edit the tokens, then run `pnpm generate`.",
    "",
    `export const layout = ${JSON.stringify(layoutData(), null, 2)} as const;`,
    "",
    "export type LayoutData = typeof layout;",
    "",
  ].join("\n");
};

/* The editor themes */

// An editor theme of PCX for one theme, in the format VS Code reads, with the hex code of each
// role. A selection lays its color over the code at a quarter, so the code still reads under it.
export const codeThemeFile = function codeThemeFile(theme: Theme): string {
  const document = themeDocument(theme);
  const name = theme === "dark" ? "PCX Dark" : "PCX Light";
  const file = editorTheme(name, theme, (role) => {
    const hex = resolveColor(document, `role.${role}`).hex.toLowerCase();
    return role === "selection" ? `${hex}40` : hex;
  });
  return `${JSON.stringify(file, null, 2)}\n`;
};

/* Every output, by its path inside the package */

export const outputs = function outputs(): Map<string, string> {
  const json = function json(document: Group): string {
    return `${JSON.stringify(document, null, 2)}\n`;
  };
  return new Map([
    ["tokens/color.tokens.json", json(colorTokens())],
    ["tokens/slate.tokens.json", json(slateTokens())],
    ["tokens/tailwind.tokens.json", json(tailwindcssTokens())],
    ["generated/theme.css", themeCss()],
    ["generated/color.ts", colorModule()],
    ["generated/typography.ts", typographyModule()],
    ["generated/layout.ts", layoutModule()],
    ["assets/pcx-logo.svg", logoFile()],
    ["generated/code-theme-dark.json", codeThemeFile("dark")],
    ["generated/code-theme-light.json", codeThemeFile("light")],
  ]);
};

export { packageRoot };
