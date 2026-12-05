// Reading the typography token file: the families, the weights and the text styles, with their
// curly brace aliases resolved. Everything else about type is computed from these.

import { aliasTarget, parseTokenFile } from "./tokens.ts";
import type { Group } from "./tokens.ts";

const packageRoot = new URL("../", import.meta.url);
const extensionKey = "pcx-agency.design-system";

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

const isGroup = function isGroup(value: unknown): value is Group {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

const childrenOf = function childrenOf(group: Group): [string, Group][] {
  return Object.entries(group).filter(
    (entry): entry is [string, Group] =>
      !entry[0].startsWith("$") && isGroup(entry[1]),
  );
};

const groupAt = function groupAt(document: Group, path: string): Group {
  let current: unknown = document;
  for (const name of path.split(".")) {
    if (!isGroup(current) || !(name in current)) {
      throw new Error(`No group or token at ${path}`);
    }
    current = current[name];
  }
  if (!isGroup(current)) {
    throw new Error(`${path} is not a group or a token.`);
  }
  return current;
};

// The value at a token path, following aliases until a literal value.
export const resolveValue = function resolveValue(
  document: Group,
  path: string,
  visited: readonly string[] = [],
): unknown {
  if (visited.includes(path)) {
    throw new Error(`Circular reference: ${[...visited, path].join(" to ")}`);
  }
  const token = groupAt(document, path);
  if (!("$value" in token)) {
    throw new Error(`${path} is a group, not a token.`);
  }
  const target = aliasTarget(token.$value);
  return target === null
    ? token.$value
    : resolveValue(document, target, [...visited, path]);
};

// A field of a composite value: a literal, or an alias to another token.
const resolveField = function resolveField(
  document: Group,
  value: unknown,
): unknown {
  const target = aliasTarget(value);
  return target === null ? value : resolveValue(document, target);
};

const pixelsOf = function pixelsOf(value: unknown, where: string): number {
  if (
    !isGroup(value) ||
    typeof value.value !== "number" ||
    value.unit !== "px"
  ) {
    throw new Error(`${where} must be a dimension in pixels.`);
  }
  return value.value;
};

const keyOf = function keyOf(reference: unknown, where: string): string {
  const target = aliasTarget(reference);
  const key = target?.split(".").at(-1);
  if (!key) {
    throw new Error(`${where} must point at a token.`);
  }
  return key;
};

const extensionOf = function extensionOf(token: Group): Group {
  const extensions: unknown = token.$extensions;
  const own: unknown = isGroup(extensions)
    ? (extensions as Record<string, unknown>)[extensionKey]
    : undefined;
  return isGroup(own) ? own : {};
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

// A fixed style sets its line in whole pixels, so lines sit on the pixel grid. A fluid one keeps the ratio.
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
