// Reading values out of a token document: groups, aliases, dimensions and this package's own
// extension. The typography and layout modules both read their tokens through these.

import { aliasTarget } from "./tokens.ts";
import type { Group } from "./tokens.ts";

export const extensionKey = "pcx-agency.design-system";

export const isGroup = function isGroup(value: unknown): value is Group {
  return typeof value === "object" && value !== null && !Array.isArray(value);
};

export const childrenOf = function childrenOf(group: Group): [string, Group][] {
  return Object.entries(group).filter(
    (entry): entry is [string, Group] =>
      !entry[0].startsWith("$") && isGroup(entry[1]),
  );
};

export const groupAt = function groupAt(document: Group, path: string): Group {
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
export const resolveField = function resolveField(
  document: Group,
  value: unknown,
): unknown {
  const target = aliasTarget(value);
  return target === null ? value : resolveValue(document, target);
};

export const pixelsOf = function pixelsOf(
  value: unknown,
  where: string,
): number {
  if (
    !isGroup(value) ||
    typeof value.value !== "number" ||
    value.unit !== "px"
  ) {
    throw new Error(`${where} must be a dimension in pixels.`);
  }
  return value.value;
};

export const millisecondsOf = function millisecondsOf(
  value: unknown,
  where: string,
): number {
  if (
    !isGroup(value) ||
    typeof value.value !== "number" ||
    value.unit !== "ms"
  ) {
    throw new Error(`${where} must be a duration in milliseconds.`);
  }
  return value.value;
};

// The last name of the token an alias points at, such as bold for {font.weight.bold}.
export const keyOf = function keyOf(reference: unknown, where: string): string {
  const target = aliasTarget(reference);
  const key = target?.split(".").at(-1);
  if (!key) {
    throw new Error(`${where} must point at a token.`);
  }
  return key;
};

export const extensionOf = function extensionOf(token: Group): Group {
  const extensions: unknown = token.$extensions;
  const own: unknown = isGroup(extensions)
    ? (extensions as Record<string, unknown>)[extensionKey]
    : undefined;
  return isGroup(own) ? own : {};
};
