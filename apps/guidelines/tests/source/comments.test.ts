import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { test } from "node:test";

import * as ts from "typescript";

import { noBreach, website } from "./website.ts";

// A comment line is at most 100 characters, in the website and in the design system it shows.
// The comments are found by the parser of TypeScript, so a pair of slashes in a string or a
// link is never taken for one. A style sheet has block comments only.

const longest = 100;

const repository = join(website, "../../");

// The folders of the files people write in each package, never the installed ones, the built
// ones or the ones `pnpm generate` writes, whose comments stand in the strings of the generator.
const folders = [
  "apps/guidelines/app",
  "apps/guidelines/components",
  "apps/guidelines/tests",
  "packages/design-system/source",
  "packages/design-system/scripts",
  "packages/design-system/tests",
];

// Files whose long comment lines wait, each with its reason. Each is an open point.
const filesWaiting: Partial<Record<string, string>> = {};

const files = [
  ...folders.flatMap((folder) =>
    readdirSync(join(repository, folder), {
      recursive: true,
      withFileTypes: true,
    })
      .filter((entry) => entry.isFile())
      .map((entry) =>
        join(entry.parentPath, entry.name).slice(repository.length),
      ),
  ),
  ...["apps/guidelines", "packages/design-system", "."].flatMap((folder) =>
    readdirSync(join(repository, folder), { withFileTypes: true })
      .filter((entry) => entry.isFile())
      .map((entry) => join(folder, entry.name)),
  ),
].filter((name) => /\.(?:tsx?|mjs|js|css)$/.test(name));

// The start and the end of each comment of a file of code.
const commentsInCode = function commentsInCode(name: string, text: string) {
  const tree = ts.createSourceFile(
    name,
    text,
    ts.ScriptTarget.Latest,
    true,
    name.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  const ranges = new Map<number, number>();
  // The text between tags is not code, so a pair of slashes in it is not a comment: not when
  // the text itself is read, and not when the scan after the tag before it runs into the text.
  const words: { start: number; end: number }[] = [];
  const visit = function visit(node: ts.Node) {
    if (node.kind === ts.SyntaxKind.JsxText) {
      words.push({ start: node.pos, end: node.end });
    } else {
      for (const range of [
        ...(ts.getLeadingCommentRanges(text, node.pos) ?? []),
        ...(ts.getTrailingCommentRanges(text, node.end) ?? []),
      ]) {
        ranges.set(range.pos, range.end);
      }
    }
    for (const child of node.getChildren(tree)) {
      visit(child);
    }
  };
  visit(tree);
  return [...ranges]
    .map(([start, end]) => ({ start, end }))
    .filter(
      (comment) =>
        !words.some(
          (span) => comment.start >= span.start && comment.start < span.end,
        ),
    );
};

const commentsInStyles = function commentsInStyles(text: string) {
  return [...text.matchAll(/\/\*[\s\S]*?\*\//g)].map((match) => ({
    start: match.index,
    end: match.index + match[0].length,
  }));
};

// The files on the waiting list that still have a long comment line.
const waiting = new Set<string>();

// Each line of a file that holds a comment and is longer than the longest line allowed.
const longLines = files.flatMap((name) => {
  const text = readFileSync(join(repository, name), "utf8");
  const comments = name.endsWith(".css")
    ? commentsInStyles(text)
    : commentsInCode(name, text);
  let start = 0;
  return text.split("\n").flatMap((line, index) => {
    const end = start + line.length;
    const hasComment = comments.some(
      (comment) => comment.start < end && comment.end > start,
    );
    start = end + 1;
    if (!hasComment || line.length <= longest) {
      return [];
    }
    if (filesWaiting[name] !== undefined) {
      waiting.add(name);
      return [];
    }
    return [
      `${name}:${index + 1}: a comment line of ${line.length} characters. Wrap the comment at ${longest} characters.`,
    ];
  });
});

test("the folders hold files to check", () => {
  noBreach(
    files.length > 0
      ? []
      : ["no file was found in the folders of the packages"],
  );
});

test(`every comment line is at most ${longest} characters`, () => {
  noBreach(longLines);
});

test("every file whose long comment lines wait still has one", () => {
  noBreach(
    Object.keys(filesWaiting)
      .filter((name) => !waiting.has(name))
      .map(
        (name) =>
          `${name}: no comment line in it is longer than ${longest} characters now. Take it out of filesWaiting in tests/source/comments.test.ts.`,
      ),
  );
});
