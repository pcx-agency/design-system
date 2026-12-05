// Reading token files in the Design Tokens Community Group format (2025.10) and resolving
// their references: curly brace aliases and JSON Pointer references.

import { readFileSync } from "node:fs";

import { hexFromChannels, hexFromOklch } from "./color-math.ts";
import type { Channels } from "./color-math.ts";

export type ColorSpace = "srgb" | "oklch";

export type ColorValue = {
  colorSpace: ColorSpace;
  components: readonly number[] | { $ref: string };
  alpha?: number;
  hex?: string;
};

export type Token = {
  $type?: "color";
  $value: ColorValue | string;
  $description?: string;
  $extensions?: Record<string, unknown>;
};

export type Group = {
  [name: string]: Group | Token | string | Record<string, unknown> | undefined;
};

// The token whose literal components a color uses, and the alpha laid over them.
export type Origin = { path: string; alpha: number };

export type Color = {
  colorSpace: ColorSpace;
  components: readonly number[];
  alpha: number;
  // The opaque color as a hex code, before alpha.
  hex: string;
  origin: Origin;
};

export const parseTokenFile = function parseTokenFile(
  path: URL | string,
): Group {
  return JSON.parse(readFileSync(path, "utf8")) as Group;
};

const isPlainObject = function isPlainObject(
  value: unknown,
): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

export const isToken = function isToken(value: unknown): value is Token {
  return isPlainObject(value) && "$value" in value;
};

// Deep merge of several files into one document. A token path defined twice is an error.
export const mergeDocuments = function mergeDocuments(
  ...documents: readonly Group[]
): Group {
  const merged: Group = {};
  const mergeInto = function mergeInto(
    target: Group,
    source: Group,
    trail: string,
  ): void {
    for (const [name, value] of Object.entries(source)) {
      if (name === "$description") {
        continue;
      }
      const existing = target[name];
      if (existing === undefined) {
        target[name] = structuredClone(value);
      } else if (
        isPlainObject(existing) &&
        isPlainObject(value) &&
        !isToken(existing) &&
        !isToken(value)
      ) {
        mergeInto(existing as Group, value as Group, `${trail}${name}.`);
      } else {
        throw new Error(`The token ${trail}${name} is defined twice.`);
      }
    }
  };
  for (const document of documents) {
    mergeInto(merged, document, "");
  }
  return merged;
};

// A JSON Pointer such as "#/deep-tech-purple/500/$value/components".
const followPointer = function followPointer(
  document: Group,
  pointer: string,
): unknown {
  if (!pointer.startsWith("#/")) {
    throw new Error(`Only pointers inside the document are read: ${pointer}`);
  }
  let current: unknown = document;
  for (const part of pointer.slice(2).split("/")) {
    const key = part.replaceAll("~1", "/").replaceAll("~0", "~");
    if (!isPlainObject(current) || !(key in current)) {
      throw new Error(`The pointer leads nowhere: ${pointer}`);
    }
    current = current[key];
  }
  return current;
};

// The token at a dotted path such as "slate.950", with the type its groups give it.
export const tokenAt = function tokenAt(
  document: Group,
  path: string,
): Token & { $type: "color" } {
  let current: unknown = document;
  let inherited: unknown = undefined;
  for (const name of path.split(".")) {
    if (!isPlainObject(current) || !(name in current)) {
      throw new Error(`No token at ${path}`);
    }
    if ("$type" in current) {
      inherited = current.$type;
    }
    current = current[name];
  }
  if (!isToken(current)) {
    throw new Error(`${path} is a group, not a token.`);
  }
  const type = current.$type ?? inherited;
  if (type !== "color") {
    throw new Error(`${path} is not a color token.`);
  }
  return { ...current, $type: "color" };
};

const aliasPattern = /^\{([^{}]+)\}$/;

// The path inside a curly brace alias, or null for any other value.
export const aliasTarget = function aliasTarget(value: unknown): string | null {
  if (typeof value !== "string") {
    return null;
  }
  return aliasPattern.exec(value)?.[1] ?? null;
};

const hexFromValue = function hexFromValue(
  colorSpace: ColorSpace,
  components: readonly number[],
): string {
  const [first = 0, second = 0, third = 0] = components;
  return colorSpace === "srgb"
    ? hexFromChannels([first, second, third])
    : hexFromOklch([first, second, third] as Channels);
};

// Resolves the token at a path to a color, following aliases and pointers.
export const resolveColor = function resolveColor(
  document: Group,
  path: string,
  visited: readonly string[] = [],
): Color {
  if (visited.includes(path)) {
    throw new Error(`Circular reference: ${[...visited, path].join(" to ")}`);
  }
  const token = tokenAt(document, path);
  const target = aliasTarget(token.$value);
  if (target !== null) {
    return resolveColor(document, target, [...visited, path]);
  }
  if (typeof token.$value === "string") {
    throw new Error(`${path} holds a string that is not an alias.`);
  }
  const value = token.$value;
  const alpha = value.alpha ?? 1;
  if (Array.isArray(value.components)) {
    const components = value.components as readonly number[];
    return {
      colorSpace: value.colorSpace,
      components,
      alpha,
      hex: hexFromValue(value.colorSpace, components),
      origin: { path, alpha },
    };
  }
  const pointer = (value.components as { $ref: string }).$ref;
  const match = /^#\/(.+)\/\$value\/components$/.exec(pointer);
  if (!match?.[1]) {
    throw new Error(
      `${path}: only a whole components array may be referenced.`,
    );
  }
  const referenced = resolveColor(document, match[1].split("/").join("."), [
    ...visited,
    path,
  ]);
  if (referenced.colorSpace !== value.colorSpace) {
    throw new Error(
      `${path}: its color space differs from the one it points at.`,
    );
  }
  const components = followPointer(document, pointer) as readonly number[];
  return {
    colorSpace: value.colorSpace,
    components,
    alpha,
    hex: hexFromValue(value.colorSpace, components),
    origin: { path: referenced.origin.path, alpha },
  };
};
