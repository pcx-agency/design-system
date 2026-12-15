import { createElement } from "react";
import type { ReactNode } from "react";
import { createHighlighterCore } from "shiki/core";
import type { HighlighterCore, ThemeRegistration } from "shiki/core";
import { createJavaScriptRegexEngine } from "shiki/engine/javascript";

import { colorClassNames, codeTheme } from "./code-theme.ts";

// The highlighter of the code block: it splits code into its pieces with Shiki, the highlighter
// ShadCN's code block uses, and gives each piece the utility of its code role. It has no "use
// client", so a page on the server highlights its code before it is sent, and the code reaches
// the reader already in color. A client component reads it through `useCodeHighlight`.

// The languages it reads. Each one loads the first time it is used.
const languages = {
  bash: () => import("shiki/langs/shellscript.mjs"),
  css: () => import("shiki/langs/css.mjs"),
  diff: () => import("shiki/langs/diff.mjs"),
  html: () => import("shiki/langs/html.mjs"),
  javascript: () => import("shiki/langs/javascript.mjs"),
  json: () => import("shiki/langs/json.mjs"),
  jsx: () => import("shiki/langs/jsx.mjs"),
  markdown: () => import("shiki/langs/markdown.mjs"),
  tsx: () => import("shiki/langs/tsx.mjs"),
  typescript: () => import("shiki/langs/typescript.mjs"),
  yaml: () => import("shiki/langs/yaml.mjs"),
};

export type CodeLanguage = keyof typeof languages;

// The other names a language goes by.
const aliases: Record<string, CodeLanguage> = {
  js: "javascript",
  md: "markdown",
  sh: "bash",
  shell: "bash",
  shellscript: "bash",
  ts: "typescript",
  yml: "yaml",
  zsh: "bash",
};

// The name of a language as the highlighter knows it, or null for one it doesn't read.
export const languageOf = function languageOf(
  name: string,
): CodeLanguage | null {
  const key = name.toLowerCase();
  // Only a name in the lists counts, never one that every object inherits, such as
  // "constructor".
  if (Object.hasOwn(languages, key)) return key as CodeLanguage;
  return Object.hasOwn(aliases, key) ? (aliases[key] ?? null) : null;
};

let highlighter: Promise<HighlighterCore> | undefined;

const getHighlighter = function getHighlighter() {
  highlighter ??= createHighlighterCore({
    themes: [codeTheme as ThemeRegistration],
    langs: [],
    engine: createJavaScriptRegexEngine({ forgiving: true }),
  });
  return highlighter;
};

// The lines of the code, each a list of its pieces in the utility of their role, or null for a
// language the highlighter doesn't read. A last empty line is left out.
export const highlightCode = async function highlightCode(
  code: string,
  language: string,
): Promise<ReactNode[] | null> {
  const name = languageOf(language);
  if (name === null) return null;
  const shiki = await getHighlighter();
  if (!shiki.getLoadedLanguages().includes(name)) {
    await shiki.loadLanguage(languages[name]);
  }
  const { tokens } = shiki.codeToTokens(code.replace(/\n$/, ""), {
    lang: name,
    theme: codeTheme.name,
  });
  return tokens.map((line) =>
    line.map((token, index) =>
      createElement(
        "span",
        {
          key: index,
          className: colorClassNames.get(token.color ?? "") ?? "text-code-text",
        },
        token.content,
      ),
    ),
  );
};
