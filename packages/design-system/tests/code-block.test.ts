import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { createElement, Fragment } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { highlightCode, languageOf } from "../source/code-highlighter.ts";
import { codePieces, codeTheme, editorRoles } from "../source/code-theme.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import {
  actionsForCodeBlock,
  folderForCodeBlock,
  headerForCodeBlock,
  holderForCodeBlock,
  languageForCodeBlock,
  nameForCodeBlock,
  resultForCodeBlock,
  titleForCodeBlock,
} from "../source/components/code-block-classes.ts";
import { copyForCodeBlock } from "../source/components/code-block-copy.ts";
import { measuresForCodeBlock as measures } from "../source/components/code-block-measures.ts";
import { codeThemeFile, themeDocument, themes } from "../source/outputs.ts";
import { resolveColor } from "../source/tokens.ts";

const read = (path: string) =>
  readFileSync(new URL(path, import.meta.url), "utf8");

const source = read("../source/components/code-block.tsx");
const classes = read("../source/components/code-block-classes.ts");
const manifest = JSON.parse(read("../package.json")) as {
  exports: Record<string, string>;
};

const pieces = [
  "CodeBlock",
  "HeaderForCodeBlock",
  "TitleForCodeBlock",
  "ActionsForCodeBlock",
  "CopyButtonForCodeBlock",
  "ContentForCodeBlock",
  "LineForCodeBlock",
  "FooterForCodeBlock",
  "LanguageForCodeBlock",
  "ResultForCodeBlock",
];

test("the code block exports ShadCN's eight pieces and two of its own, and the measures count them", () => {
  for (const name of pieces) {
    assert.match(
      source,
      new RegExp(`^export const ${name} = function ${name}\\b`, "m"),
      name,
    );
  }
  assert.equal(pieces.length, measures.parts);
  assert.match(
    read("../source/components/code-highlight.tsx"),
    /^export const useCodeHighlight = function useCodeHighlight\b/m,
  );
});

test("the package exports the code theme and the two editor themes", () => {
  assert.equal(manifest.exports["./code-theme"], "./dist/source/code-theme.js");
  assert.equal(
    manifest.exports["./code-themes/*"],
    "./generated/code-theme-*.json",
  );
});

test("the classes draw the room the measures give", () => {
  const { unit } = measures;
  assert.match(classes, /overflow-auto p-4 /);
  assert.equal(4 * unit, measures.padding);
  assert.match(
    classes,
    /group-data-\[size=small\]\/code-block:px-3 group-data-\[size=small\]\/code-block:py-3/,
  );
  assert.equal(3 * unit, measures.small.sides);
  assert.equal(3 * unit, measures.small.ends);
  assert.match(classes, /"flex min-h-11 /);
  assert.equal(11 * unit, measures.header);
  assert.match(classes, /before:min-w-6 /);
  assert.equal(6 * unit, measures.numbers.width);
  assert.match(classes, /in-data-numbered:gap-x-4 /);
  assert.equal(4 * unit, measures.numbers.gap);
  assert.match(
    source,
    new RegExp(`setOutcome\\("idle"\\),\\s*${measures.outcome},?\\s*\\)`),
  );
});

// A long name of a file never reaches the language or the copy button. The title narrows to the
// room the header leaves it, the folder gives way first, and then the name shortens with an
// ellipsis inside its holder. The gap of the header stands between the title and what follows
// it, and the language, the result and the actions never shrink, so they keep their place.
test("a long name of a file shortens before it reaches the language, and the header keeps its gap", () => {
  const has = (list: string, name: string) =>
    assert.ok(list.split(" ").includes(name), `${name} in "${list}"`);
  has(headerForCodeBlock, "flex");
  has(headerForCodeBlock, "gap-3");
  has(headerForCodeBlock, "min-w-0");
  has(titleForCodeBlock, "min-w-0");
  has(holderForCodeBlock, "flex");
  has(holderForCodeBlock, "min-w-0");
  has(folderForCodeBlock, "min-w-0");
  has(folderForCodeBlock, "truncate");
  has(nameForCodeBlock, "truncate");
  has(nameForCodeBlock, "max-w-full");
  for (const end of [
    languageForCodeBlock,
    resultForCodeBlock,
    actionsForCodeBlock,
  ]) {
    has(end, "shrink-0");
  }
  // The folder and the name, or the words of a title with no file, sit in the holder.
  assert.match(
    source,
    /<span className=\{holderForCodeBlock\}>\s*\{file === undefined \?/,
  );
});

// A line that was added or taken away says so by a sign too, never by its color alone.
test("a line that changed carries a sign as well as a wash", () => {
  assert.match(
    classes,
    /added:\s*"bg-success-ink\/quiet after:text-success-ink after:content-\['\+'\]"/,
  );
  assert.match(
    classes,
    /removed:\s*"bg-error-ink\/quiet after:text-error-ink after:content-\['−'\]"/,
  );
  assert.match(classes, /highlighted: "bg-note-ink\/quiet"/);
});

// Every color of the code is a role, so it comes from the brand colors and Slate, and each one
// reaches AA on the ground, and on the wash of every line that changed, in both themes.
test("every color of the code reaches AA on the ground and on each wash, in both themes", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const ground = resolveColor(document, "role.ground").hex;
    const grounds = [
      ground,
      ...["success-ink", "error-ink", "note-ink"].map((role) =>
        mixOnto(
          resolveColor(document, `role.${role}`).hex,
          ground,
          measures.wash / 100,
        ),
      ),
    ];
    for (const piece of codePieces) {
      const ink = resolveColor(document, `role.${piece.role}`).hex;
      for (const behind of grounds) {
        const ratio = contrastRatio(ink, behind);
        assert.ok(
          ratio >= measures.contrast,
          `${piece.role} in the ${theme} theme reaches ${ratio.toFixed(2)} on ${behind}`,
        );
      }
    }
  }
});

test("each piece of code takes its role, by a utility of the theme, and no style of its own", () => {
  for (const piece of codePieces) {
    assert.equal(piece.className, `text-${piece.role}`);
    assert.ok(piece.scopes.length > 0, piece.name);
  }
  for (const rule of codeTheme.tokenColors) {
    assert.deepEqual(Object.keys(rule.settings), ["foreground"], rule.name);
    assert.match(rule.settings.foreground, /^var\(--role-code-[a-z]+\)$/);
  }
});

test("the editor themes give each piece the color of its role in each theme", () => {
  for (const theme of themes) {
    const document = themeDocument(theme);
    const file = JSON.parse(codeThemeFile(theme)) as ReturnType<
      typeof JSON.parse
    >;
    assert.equal(file.type, theme);
    for (const [index, piece] of codePieces.entries()) {
      assert.equal(
        file.tokenColors[index].settings.foreground,
        resolveColor(document, `role.${piece.role}`).hex.toLowerCase(),
        `${piece.name} in the ${theme} theme`,
      );
    }
    assert.equal(
      file.colors["editor.background"],
      resolveColor(document, "role.ground").hex.toLowerCase(),
    );
    assert.deepEqual(Object.keys(file.colors), Object.keys(editorRoles));
  }
});

test("the highlighter gives each piece of a TSX line the utility of its role", async () => {
  const lines = await highlightCode(
    `import { Button } from "./button";\n<Button size="small">{2}</Button>`,
    "tsx",
  );
  assert.ok(lines !== null);
  const markup = renderToStaticMarkup(createElement(Fragment, null, ...lines));
  assert.match(markup, /<span class="text-code-keyword">import<\/span>/);
  assert.match(
    markup,
    /<span class="text-code-string">&quot;\.\/button&quot;<\/span>/,
  );
  assert.match(markup, /<span class="text-code-type">Button<\/span>/);
  assert.match(markup, /<span class="text-code-property">size<\/span>/);
  assert.match(markup, /<span class="text-code-constant">2<\/span>/);
  assert.equal(await highlightCode("print()", "cobol"), null);
});

test("a run that failed or passed says so in a word and a mark, never by its color alone", () => {
  assert.match(source, /error: "Failed",\s*success: "Passed",/);
  assert.match(
    source,
    /status === "error" \? <IconSignError \/> : <IconSignSuccess \/>/,
  );
  // Each line of the output takes the mark of its status before its words.
  assert.match(source, /variant === "error" \? <IconSignError \/> : null/);
  assert.match(source, /variant === "success" \? <IconSignSuccess \/> : null/);
  // A status colors no hairline and draws no glow: the wash of its ink is flat.
  assert.doesNotMatch(classes, /border-error-ink|shadow|glow|blur/);
  assert.match(classes, /error:\s*"bg-error-ink\/quiet text-error-ink/);
  assert.match(classes, /success:\s*"bg-success-ink\/quiet text-success-ink/);
  // A command stands after the prompt of a terminal, which a selection and a screen reader
  // never take.
  assert.match(source, /aria-hidden="true"\s+className=\{promptForCodeBlock\}/);
  assert.match(classes, /promptForCodeBlock = "text-muted-ink select-none"/);
});

test("the copy button is an icon button with a hint, which turns to a check and a word", () => {
  assert.match(source, /<HintTrigger\s+render=\{\s*<Button/);
  assert.match(source, /size=\{outcome === "idle" \? "icon-small" : "small"\}/);
  assert.match(source, /<IconCheck data-icon="inline-start" \/>/);
  assert.match(source, /<HintContent>\{`Copy \$\{label\}`\}<\/HintContent>/);
});

// Node has a navigator with no clipboard, as a window served without HTTPS has.
test("a copy without a clipboard says it failed, as one the browser refused", async () => {
  assert.equal(Object.hasOwn(navigator, "clipboard"), false);
  assert.equal(await copyForCodeBlock("pnpm check"), "failed");
  const writes: string[] = [];
  for (const [writeText, outcome] of [
    [async (text: string) => void writes.push(text), "copied"],
    [async () => Promise.reject(new Error("Refused")), "failed"],
  ] as const) {
    Object.defineProperty(navigator, "clipboard", {
      value: { writeText },
      configurable: true,
    });
    assert.equal(await copyForCodeBlock("pnpm check"), outcome);
  }
  Reflect.deleteProperty(navigator, "clipboard");
  assert.deepEqual(writes, ["pnpm check"]);
});

test("the highlighter reads only the names in its lists, never one that every object inherits", async () => {
  assert.equal(languageOf("TS"), "typescript");
  assert.equal(languageOf("tsx"), "tsx");
  for (const name of [
    "constructor",
    "__proto__",
    "toString",
    "hasOwnProperty",
  ]) {
    assert.equal(languageOf(name), null, name);
  }
  assert.equal(await highlightCode("const value = 1;", "constructor"), null);
});
