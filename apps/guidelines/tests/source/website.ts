import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { dirname, join, normalize } from "node:path";
import { fileURLToPath } from "node:url";

import * as ts from "typescript";

// What the tests of the website share: the files of the website, read from their folders so
// that a new page or a new piece is held on the day it is added, and the words of each file.

// The folder of the website, the root of every file name the tests report.
export const website = fileURLToPath(new URL("../../", import.meta.url));

// The files of a folder of the website and the folders inside it, as names from the root of the
// website, in a fixed order.
export const filesIn = function filesIn(folder: string): string[] {
  return readdirSync(join(website, folder), {
    recursive: true,
    withFileTypes: true,
  })
    .filter((entry) => entry.isFile())
    .map((entry) => join(entry.parentPath, entry.name).slice(website.length))
    .toSorted();
};

// The files of the pages and of their pieces, where every word of the website stands.
export const sourceFiles = [...filesIn("app"), ...filesIn("components")];

// The files of code, as opposed to the stylesheet.
export const codeFiles = sourceFiles.filter(
  (name) => name.endsWith(".ts") || name.endsWith(".tsx"),
);

export const sourceText = function sourceText(name: string): string {
  return readFileSync(join(website, name), "utf8");
};

const parsed = new Map<string, ts.SourceFile>();

// The syntax tree of a file of code, read once.
export const treeOf = function treeOf(name: string): ts.SourceFile {
  const known = parsed.get(name);
  if (known) {
    return known;
  }
  const tree = ts.createSourceFile(
    name,
    sourceText(name),
    ts.ScriptTarget.Latest,
    true,
    name.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS,
  );
  parsed.set(name, tree);
  return tree;
};

// Every node of a tree, in the order of the file.
export const nodesOf = function nodesOf(tree: ts.SourceFile): ts.Node[] {
  const nodes: ts.Node[] = [];
  const visit = function visit(node: ts.Node) {
    nodes.push(node);
    ts.forEachChild(node, visit);
  };
  visit(tree);
  return nodes;
};

export const lineOf = function lineOf(node: ts.Node): number {
  const tree = node.getSourceFile();
  return tree.getLineAndCharacterOfPosition(node.getStart(tree)).line + 1;
};

// The file a relative import names, or nothing for a package. An import leaves the extension
// out, so each one a file of the website can take is tried in turn.
export const importTarget = function importTarget(
  importer: string,
  specifier: string,
): string | undefined {
  if (!specifier.startsWith(".")) {
    return undefined;
  }
  const bare = normalize(join(dirname(importer), specifier));
  return [bare, `${bare}.tsx`, `${bare}.ts`, `${bare}/index.tsx`].find((name) =>
    sourceFiles.includes(name),
  );
};

// The module names a file imports, from its imports, its exports and its dynamic imports.
export const importsOf = function importsOf(name: string): string[] {
  if (name.endsWith(".css")) {
    return [...sourceText(name).matchAll(/@import\s+["']([^"']+)["']/g)].map(
      (match) => match[1] ?? "",
    );
  }
  return nodesOf(treeOf(name)).flatMap((node) => {
    if (
      (ts.isImportDeclaration(node) || ts.isExportDeclaration(node)) &&
      node.moduleSpecifier &&
      ts.isStringLiteral(node.moduleSpecifier)
    ) {
      return [node.moduleSpecifier.text];
    }
    if (
      ts.isCallExpression(node) &&
      node.expression.kind === ts.SyntaxKind.ImportKeyword &&
      node.arguments[0] &&
      ts.isStringLiteral(node.arguments[0])
    ) {
      return [node.arguments[0].text];
    }
    return [];
  });
};

// The attributes whose value is code, never words a person reads, on any tag: names of classes,
// styles, IDs, links, files, roles of ARIA, the IDs ARIA points at, the data of the page, and
// the code a code block shows.
const codeAttributes = new Set([
  "className",
  "code",
  "style",
  "id",
  "key",
  "href",
  "src",
  "role",
  "aria-labelledby",
  "aria-describedby",
  "aria-controls",
  "aria-owns",
  "aria-haspopup",
  "aria-current",
  "aria-live",
  "aria-orientation",
]);

// The attributes of HTML whose value is code only on a tag of HTML, such as the type of an input
// or the name of a field. On a part or a piece, a prop of the same name may hold words.
const codeAttributesForHtml = new Set([
  "type",
  "name",
  "htmlFor",
  "for",
  "rel",
  "target",
  "lang",
  "dir",
  "autoComplete",
  "inputMode",
]);

const isCodeAttribute = function isCodeAttribute(
  name: string,
  tag: string,
): boolean {
  return (
    codeAttributes.has(name) ||
    name.startsWith("data-") ||
    (/^[a-z]/.test(tag) && codeAttributesForHtml.has(name))
  );
};

// The kinds of node that a value passes through on its way to an attribute, such as a choice
// between two classes, a call that merges them, or the object of a style.
const passing = new Set([
  ts.SyntaxKind.JsxExpression,
  ts.SyntaxKind.ObjectLiteralExpression,
  ts.SyntaxKind.PropertyAssignment,
  ts.SyntaxKind.SpreadAssignment,
  ts.SyntaxKind.ParenthesizedExpression,
  ts.SyntaxKind.ConditionalExpression,
  ts.SyntaxKind.BinaryExpression,
  ts.SyntaxKind.TemplateSpan,
  ts.SyntaxKind.TemplateExpression,
  ts.SyntaxKind.CallExpression,
  ts.SyntaxKind.ArrayLiteralExpression,
  ts.SyntaxKind.AsExpression,
  ts.SyntaxKind.SatisfiesExpression,
]);

// The attribute a value is written in, with the name of its tag, if it is written in one.
const attributeOf = function attributeOf(
  node: ts.Node,
): { name: string; tag: string } | undefined {
  let { parent } = node;
  while (passing.has(parent.kind)) {
    parent = parent.parent;
  }
  return ts.isJsxAttribute(parent)
    ? {
        name: parent.name.getText(),
        tag: parent.parent.parent.tagName.getText(),
      }
    : undefined;
};

// A string that is the name of a module, a type, or a key of an object: code, not words.
const isCodeString = function isCodeString(node: ts.Node): boolean {
  const { parent } = node;
  return (
    ts.isImportDeclaration(parent) ||
    ts.isExportDeclaration(parent) ||
    ts.isExternalModuleReference(parent) ||
    ts.isLiteralTypeNode(parent) ||
    (ts.isCallExpression(parent) &&
      parent.expression.kind === ts.SyntaxKind.ImportKeyword) ||
    ((ts.isPropertyAssignment(parent) || ts.isPropertySignature(parent)) &&
      parent.name === node) ||
    ts.isElementAccessExpression(parent)
  );
};

// A piece of a file that holds words: a string, a part of a template between its values, or
// the text between the tags of JSX.
export type Piece = {
  file: string;
  line: number;
  text: string;
  // Text between tags, and a string that starts with a capital letter and holds a space, are
  // sentences and names a person reads. Anything else may be a class, a key or a value of code.
  isProse: boolean;
  // The attribute the piece is written in, with the name of its tag, when it is the value of one.
  attribute?: { name: string; tag: string };
};

// The words of a whole template, with a value standing for each of its values, so each part of
// a sentence is known as a sentence.
const wholeTextOf = function wholeTextOf(node: ts.Node): string {
  const template = ts.isTemplateHead(node)
    ? node.parent
    : ts.isTemplateMiddle(node) || ts.isTemplateTail(node)
      ? node.parent.parent
      : undefined;
  if (template === undefined || !ts.isTemplateExpression(template)) {
    return (node as ts.LiteralLikeNode).text;
  }
  return [
    template.head.text,
    ...template.templateSpans.map((span) => span.literal.text),
  ].join("value");
};

const piecesFound = new Map<string, Piece[]>();

// Every piece of a file that holds words, with the names of modules, types and keys left out.
export const piecesOf = function piecesOf(file: string): Piece[] {
  const known = piecesFound.get(file);
  if (known) {
    return known;
  }
  const pieces = nodesOf(treeOf(file)).flatMap((node): Piece[] => {
    if (ts.isJsxText(node)) {
      const text = node.text.replaceAll(/\s+/g, " ").trim();
      return text === ""
        ? []
        : [{ file, line: lineOf(node), text, isProse: true }];
    }
    const isString =
      ts.isStringLiteral(node) ||
      ts.isNoSubstitutionTemplateLiteral(node) ||
      ts.isTemplateHead(node) ||
      ts.isTemplateMiddle(node) ||
      ts.isTemplateTail(node);
    if (!isString || isCodeString(node)) {
      return [];
    }
    const { text } = node as ts.LiteralLikeNode;
    const piece: Piece = {
      file,
      line: lineOf(node),
      text,
      isProse: /^[A-Z][\s\S]* /.test(wholeTextOf(node)),
    };
    const attribute = attributeOf(node);
    return [attribute === undefined ? piece : { ...piece, attribute }];
  });
  piecesFound.set(file, pieces);
  return pieces;
};

// The pieces a person reads: everything but the values of attributes that hold code.
export const wordsOf = function wordsOf(file: string): Piece[] {
  return piecesOf(file).filter(
    ({ attribute }) =>
      attribute === undefined ||
      !isCodeAttribute(attribute.name, attribute.tag),
  );
};

// A word joined to code by a dash, a colon, a slash, a dot before a letter and the like stands
// in a name of code, such as `data-state` or `sitemap.xml`, and not in a sentence.
export const touchesCode = function touchesCode(
  text: string,
  start: number,
  end: number,
): boolean {
  const before = text.slice(Math.max(0, start - 1), start);
  const after = text.slice(end, end + 2);
  return /[-_/:@[=.$]/.test(before) || /^(?:[-_/:@[=(]|\.\w)/.test(after);
};

// A breach names its file and line, and says what to do. A rule holds when it finds none, and
// a failing rule shows each breach on a line of its own.
export const noBreach = function noBreach(breaches: readonly string[]): void {
  assert.ok(breaches.length === 0, `\n${breaches.join("\n")}\n`);
};

// The pages of the parts: each folder of `app/components` with a page in it.
export const partPages = filesIn("app/components").filter((name) =>
  /^app\/components\/[^/]+\/page\.tsx$/.test(name),
);
