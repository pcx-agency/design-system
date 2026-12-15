// Reading the typography token file: the families, the weights and the text styles, with their
// curly brace aliases resolved. Everything else about type is computed from these.

import { aliasTarget, parseTokenFile } from "./tokens.ts";
import type { Group } from "./tokens.ts";
import {
  childrenOf,
  extensionOf,
  groupAt,
  isGroup,
  keyOf,
  pixelsOf,
  resolveField,
  resolveValue,
} from "./values.ts";

const packageRoot = new URL("../", import.meta.url);

export type Dimension = { value: number; unit: "px" | "rem" };

export type Family = {
  key: string;
  description: string;
  stack: readonly string[];
};

export type Weight = {
  key: string;
  description: string;
  value: number;
  // The weight this one points at, such as extra-bold for display. Null for a literal value.
  alias: string | null;
};

export type TextStyle = {
  key: string;
  name: string;
  description: string;
  family: string;
  weight: string;
  weightValue: number;
  // The size in pixels. A fluid style grows from its smallest size to this one.
  size: number;
  smallest: number | null;
  // The middle term of the clamp of a fluid style, such as 14vw.
  rate: string | null;
  lineHeight: number;
  letterSpacing: number;
};

export const typographyDocument = function typographyDocument(): Group {
  return parseTokenFile(new URL("tokens/typography.tokens.json", packageRoot));
};

export const families = function families(document: Group): Family[] {
  return childrenOf(groupAt(document, "font.family")).map(([key, token]) => {
    const stack = token.$value;
    if (
      !Array.isArray(stack) ||
      !stack.every((name) => typeof name === "string")
    ) {
      throw new Error(`font.family.${key} must be a list of names.`);
    }
    return {
      key,
      description: String(token.$description ?? ""),
      stack: stack as string[],
    };
  });
};

export const weights = function weights(document: Group): Weight[] {
  return childrenOf(groupAt(document, "font.weight")).map(([key, token]) => {
    const path = `font.weight.${key}`;
    const value = resolveValue(document, path);
    if (typeof value !== "number") {
      throw new Error(`${path} must be a number.`);
    }
    return {
      key,
      description: String(token.$description ?? ""),
      value,
      alias: aliasTarget(token.$value)?.split(".").at(-1) ?? null,
    };
  });
};

export const textStyles = function textStyles(document: Group): TextStyle[] {
  return childrenOf(groupAt(document, "text")).map(([key, token]) => {
    const where = `text.${key}`;
    const value = resolveValue(document, where);
    if (!isGroup(value)) {
      throw new Error(`${where} must be a typography value.`);
    }
    const weightValue = resolveField(document, value.fontWeight);
    const lineHeight = resolveField(document, value.lineHeight);
    if (typeof weightValue !== "number" || typeof lineHeight !== "number") {
      throw new Error(`${where}: its weight and line height must be numbers.`);
    }
    const extension = extensionOf(token);
    const size = pixelsOf(resolveField(document, value.fontSize), where);
    const isFluid = "smallest" in extension;
    return {
      key,
      name: String(extension.name ?? key),
      description: String(token.$description ?? ""),
      // Read from the resolved value, so a style may point at another whole style.
      family: keyOf(value.fontFamily, `${where} fontFamily`),
      weight: keyOf(value.fontWeight, `${where} fontWeight`),
      weightValue,
      size,
      smallest: isFluid
        ? pixelsOf(extension.smallest, `${where} smallest`)
        : null,
      rate: isFluid ? String(extension.fluid) : null,
      lineHeight,
      letterSpacing: pixelsOf(
        resolveField(document, value.letterSpacing),
        `${where} letterSpacing`,
      ),
    };
  });
};

const round = function round(value: number, places: number): number {
  const factor = 10 ** places;
  return Math.round(value * factor) / factor;
};

/* CSS values */

// A name such as Gilroy or SF Mono is quoted. A generic family such as system-ui is a keyword.
const genericFamilies = new Set([
  "serif",
  "sans-serif",
  "monospace",
  "system-ui",
  "ui-sans-serif",
  "ui-serif",
  "ui-monospace",
]);

// A value of type beside the text styles, in a unit of its own type: a measure of a line, a line
// height or a letter spacing. Its utility sets it, and its variable holds it in the theme.
export type TypeValue = {
  key: string;
  name: string;
  description: string;
  value: number;
  utility: string;
  variable: string;
  css: string;
};

// Each kind of value: its group in the token file, the start of its utility, the start of its
// variable in the theme of Tailwind, and the unit it is written in.
const typeValueKinds = {
  measure: { utility: "max-w-", variable: "--container-", unit: "em" },
  leading: { utility: "leading-", variable: "--leading-", unit: "" },
  tracking: { utility: "tracking-", variable: "--tracking-", unit: "em" },
} as const;

const typeValues = function typeValues(
  document: Group,
  kind: keyof typeof typeValueKinds,
): TypeValue[] {
  const { utility: start, variable, unit } = typeValueKinds[kind];
  return childrenOf(groupAt(document, kind)).map(([key, token]) => {
    const path = `${kind}.${key}`;
    const value = resolveValue(document, path);
    if (typeof value !== "number") {
      throw new Error(`${path} must be a number.`);
    }
    const extension = extensionOf(token);
    const { utility } = extension;
    if (typeof utility !== "string" || !utility.startsWith(start)) {
      throw new Error(`${path} must name a utility that starts with ${start}.`);
    }
    return {
      key,
      name: typeof extension.name === "string" ? extension.name : key,
      description: String(token.$description ?? ""),
      value,
      utility,
      variable: `${variable}${utility.slice(start.length)}`,
      css: `${value}${unit}`,
    };
  });
};

// The measures of a line, in em of the type, such as max-w-measure.
export const typeMeasures = function typeMeasures(
  document: Group,
): TypeValue[] {
  return typeValues(document, "measure");
};

// The line heights beside the text styles, as a ratio, such as leading-marked.
export const leadings = function leadings(document: Group): TypeValue[] {
  return typeValues(document, "leading");
};

// The letter spacings beside the text styles, in em, such as tracking-headline.
export const trackings = function trackings(document: Group): TypeValue[] {
  return typeValues(document, "tracking");
};

export const familyCss = function familyCss(family: Family): string {
  return family.stack
    .map((name) => (genericFamilies.has(name) ? name : `"${name}"`))
    .join(", ");
};

export const sizeCss = function sizeCss(style: TextStyle): string {
  return style.smallest === null
    ? `${style.size}px`
    : `clamp(${style.smallest}px, ${style.rate}, ${style.size}px)`;
};

// A fixed style sets its line in whole pixels, so lines sit on the pixel grid. A fluid one keeps
// the ratio.
export const lineHeightPixels = function lineHeightPixels(
  style: TextStyle,
): number | null {
  return style.smallest === null
    ? Math.round(style.size * style.lineHeight)
    : null;
};

export const lineHeightCss = function lineHeightCss(style: TextStyle): string {
  const pixels = lineHeightPixels(style);
  return pixels === null ? String(style.lineHeight) : `${pixels}px`;
};

// Letter spacing in em, so it follows the size of a fluid style.
export const letterSpacingEm = function letterSpacingEm(
  style: TextStyle,
): number {
  return round(style.letterSpacing / style.size, 4);
};

export const letterSpacingCss = function letterSpacingCss(
  style: TextStyle,
): string {
  const em = letterSpacingEm(style);
  return em === 0 ? "0" : `${em}em`;
};
