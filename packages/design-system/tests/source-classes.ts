// Reading classes out of the source of a part, where a test can't run the part itself. A part
// takes the touch box, the focus outline and the disabled look from `buttonClasses` by name, so
// each name is read as the classes it stands for.
import { buttonClasses } from "../source/components/button-classes.ts";
import { listClasses } from "../source/components/list-classes.ts";
import { textClasses } from "../source/components/text-classes.ts";
import { strengths } from "../source/strengths.ts";

// The shared classes a part reads by name, such as `buttonClasses.focus`.
const shared: Record<string, string> = Object.fromEntries([
  ...Object.entries(buttonClasses).map(([key, value]) => [
    `buttonClasses.${key}`,
    value,
  ]),
  ...Object.entries(textClasses).map(([key, value]) => [
    `textClasses.${key}`,
    value,
  ]),
  ...Object.entries(listClasses).map(([key, value]) => [
    `listClasses.${key}`,
    value,
  ]),
]);

// A name of shared classes in a source, such as `textClasses.capitals`.
const patternForShared = /\b(?:buttonClasses|textClasses|listClasses)\.\w+\b/;

// The text of a list of class texts: quoted texts, template texts and names of shared classes,
// joined by a space, in their order.
export const classesOf = function classesOf(code: string): string {
  const pieces = [
    ...code.matchAll(
      new RegExp(`"([^"\\n]*)"|\`([^\`]*)\`|(${patternForShared.source})`, "g"),
    ),
  ].map(([, quoted, template, name]) => {
    if (name !== undefined) {
      return shared[name] ?? name;
    }
    return (quoted ?? template ?? "").replaceAll(
      /\$\{([\w.]+)\}/g,
      (whole, inner: string) => shared[inner] ?? whole,
    );
  });
  return pieces.join(" ").trim();
};

// A source with every name of the shared classes of words written out as the quoted text it
// stands for, and every template of them as one quoted text, so a test reads the classes of
// words a part really takes. The names of the button's classes stay, so a test still sees that
// a part takes them by name.
export const writeOutShared = function writeOutShared(source: string): string {
  return source
    .replaceAll(
      /`((?:[^`$]|\$\{(?:textClasses|listClasses)\.\w+\})*)`/g,
      (whole, inner: string) =>
        inner.includes("${") ? `"${classesOf(whole)}"` : whole,
    )
    .replaceAll(
      /(?<![\w.])(?:textClasses|listClasses)\.\w+\b(?![\w}])/g,
      (name) => `"${shared[name] ?? name}"`,
    );
};

// The first argument of a call that starts at a place in a source: everything up to the comma or
// the parenthesis that closes it, outside quotes and brackets.
export const argumentAt = function argumentAt(
  source: string,
  from: number,
): string {
  let depth = 0;
  let quote = "";
  for (let index = from; index < source.length; index += 1) {
    const character = source[index] ?? "";
    if (quote !== "") {
      if (character === quote) {
        quote = "";
      }
    } else if (character === '"' || character === "`") {
      quote = character;
    } else if (character === "[" || character === "(") {
      depth += 1;
    } else if (character === "]" || character === ")") {
      if (depth === 0) {
        return source.slice(from, index);
      }
      depth -= 1;
    } else if (character === "," && depth === 0) {
      return source.slice(from, index);
    }
  }
  return source.slice(from);
};

// The base of the first `cva` call of a source, or of the one assigned to a name: a quoted
// text, or a list of texts and keys of `buttonClasses`.
export const baseOf = function baseOf(source: string, name?: string): string {
  const start = new RegExp(
    `${name === undefined ? "" : `${name} = `}cva\\(`,
  ).exec(source);
  if (start === null) {
    return "";
  }
  return classesOf(argumentAt(source, start.index + start[0].length));
};

// The classes of a constant of a source: its text, or the texts and keys of `buttonClasses`
// it joins, up to the semicolon that ends it.
export const constantOf = function constantOf(
  source: string,
  name: string,
): string {
  const start = new RegExp(`\\b${name} =\\s*`).exec(source);
  if (start === null) {
    return "";
  }
  let quote = "";
  for (
    let index = start.index + start[0].length;
    index < source.length;
    index += 1
  ) {
    const character = source[index] ?? "";
    if (quote !== "") {
      if (character === quote) {
        quote = "";
      }
    } else if (character === '"' || character === "`") {
      quote = character;
    } else if (character === ";") {
      return classesOf(source.slice(start.index + start[0].length, index));
    }
  }
  return "";
};

// What a class writes after the slash for a share in percent: the name of the strength, such
// as quiet for 10, or the number itself where no strength has a name.
export const keyForShare = function keyForShare(percent: number): string {
  const found = Object.entries(strengths).find(
    ([, strength]) => strength.percent === percent,
  );
  return found?.[0] ?? String(percent);
};

// The share in percent of a strength that a class names after the slash, or of a number
// written there.
export const shareForKey = function shareForKey(name: string): number {
  const strength = (strengths as Record<string, { percent: number }>)[name];
  return strength === undefined ? Number(name) : strength.percent;
};
