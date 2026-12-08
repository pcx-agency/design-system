import assert from "node:assert/strict";
import { basename, dirname } from "node:path";
import { test } from "node:test";

import * as ts from "typescript";

import {
  importTarget,
  nodesOf,
  noBreach,
  partPages,
  treeOf,
} from "./website.ts";

// The sections of each page of a part, read from the page and from the pieces it is built of,
// so a new page is held to the same rules on the day it is added.

type Section = { id: string; name: string };

// The ID of a section is the slug of its title. These titles keep another ID.
const idsForTitles: Partial<Record<string, { id: string; reason: string }>> = {
  "States and statuses": {
    id: "states",
    reason:
      "The shared section of states keeps one ID on every page, with statuses or without.",
  },
  "As a link": {
    id: "link",
    reason:
      "The Badge page links this section by its short ID, given before the rule stood.",
  },
  "How it grows": {
    id: "grows",
    reason:
      "The Multi-line input page links this section by its short ID, given before the rule stood.",
  },
  "Long trail": {
    id: "long",
    reason:
      "The Trail page links this section by its short ID, given before the rule stood.",
  },
};

// The pages of a part that have no "In use" section yet. They are open points: each one ends
// with its rules, and a page that is not on this list ends with "In use" and then "Rules".
const pagesWithout = new Set(["badge", "button", "label", "menu"]);

const slugOf = function slugOf(title: string): string {
  return title
    .toLowerCase()
    .replaceAll(/[^a-z0-9]+/g, "-")
    .replaceAll(/^-|-$/g, "");
};

// The text of a string attribute of a JSX tag, when it is written out.
const attributeText = function attributeText(
  attributes: ts.JsxAttributes,
  name: string,
): string | undefined {
  const attribute = attributes.properties.find(
    (property) =>
      ts.isJsxAttribute(property) && property.name.getText() === name,
  );
  if (
    attribute &&
    ts.isJsxAttribute(attribute) &&
    attribute.initializer &&
    ts.isStringLiteral(attribute.initializer)
  ) {
    return attribute.initializer.text;
  }
  return undefined;
};

// The tags of JSX in a file, in order, with the file each one is imported from.
const tagsOf = function tagsOf(file: string) {
  const nodes = nodesOf(treeOf(file));
  const imported = new Map<string, string>();
  for (const node of nodes) {
    if (
      ts.isImportDeclaration(node) &&
      ts.isStringLiteral(node.moduleSpecifier) &&
      node.importClause?.namedBindings &&
      ts.isNamedImports(node.importClause.namedBindings)
    ) {
      const source = importTarget(file, node.moduleSpecifier.text);
      for (const element of node.importClause.namedBindings.elements) {
        if (source) {
          imported.set(element.name.text, source);
        }
      }
    }
  }
  return nodes
    .filter(
      (node): node is ts.JsxOpeningElement | ts.JsxSelfClosingElement =>
        ts.isJsxOpeningElement(node) || ts.isJsxSelfClosingElement(node),
    )
    .map((tag) => ({
      tag,
      source: imported.get(tag.tagName.getText()),
    }));
};

// The section a piece of a page shows: the first tag of the file with an ID and a title, or
// else the section of a piece it is built of, such as the shared section of states.
const sectionOf = function sectionOf(
  file: string,
  seen: ReadonlySet<string> = new Set(),
): Section | undefined {
  const tags = tagsOf(file);
  for (const { tag } of tags) {
    const id = attributeText(tag.attributes, "id");
    const title = attributeText(tag.attributes, "title");
    if (id !== undefined && title !== undefined) {
      return { id, name: title };
    }
  }
  for (const { source } of tags) {
    if (source && !seen.has(source)) {
      const found = sectionOf(source, new Set([...seen, file]));
      if (found) {
        return found;
      }
    }
  }
  return undefined;
};

// What a page says it holds and what it holds: the links of its top bar, and the sections of
// the pieces inside its frame, in order.
const pageContents = function pageContents(page: string) {
  const nodes = nodesOf(treeOf(page));
  const links = nodes
    .filter(
      (node): node is ts.VariableDeclaration =>
        ts.isVariableDeclaration(node) && node.name.getText() === "links",
    )
    .flatMap((node) =>
      node.initializer && ts.isArrayLiteralExpression(node.initializer)
        ? node.initializer.elements.filter(ts.isObjectLiteralExpression)
        : [],
    )
    .map((link) => {
      const valueOf = (key: string) => {
        const property = link.properties.find(
          (entry) => entry.name?.getText() === key,
        );
        return property &&
          ts.isPropertyAssignment(property) &&
          ts.isStringLiteral(property.initializer)
          ? property.initializer.text
          : `(${key} is not written out)`;
      };
      return { id: valueOf("id"), name: valueOf("name") };
    });
  const frame = nodes.find(
    (node): node is ts.JsxElement =>
      ts.isJsxElement(node) &&
      node.openingElement.tagName.getText() === "PageFrame",
  );
  // Only the tags right inside the frame are pieces of the page.
  const pieces = tagsOf(page).filter(({ tag }) => {
    const element = ts.isJsxOpeningElement(tag) ? tag.parent : tag;
    return frame !== undefined && element.parent === frame;
  });
  const sections = pieces.flatMap(({ source }) => {
    const section = source ? sectionOf(source) : undefined;
    return section ? [section] : [];
  });
  return { name: basename(dirname(page)), links, sections };
};

const pages = partPages.map((page) => ({ page, ...pageContents(page) }));

test("the folder holds pages of parts to check", () => {
  assert.ok(pages.length > 0, "no page was found in app/components");
  noBreach(
    pages
      .filter(({ sections }) => sections.length === 0)
      .map(
        ({ page }) =>
          `${page}: no section was found inside its PageFrame. Build each section with Section.`,
      ),
  );
});

test("the top bar of each page links its sections, by ID and name, in order", () => {
  noBreach(
    pages.flatMap(({ page, links, sections }) => {
      const said = links.map(({ id, name }) => `${id} (${name})`).join(", ");
      const shown = sections
        .map(({ id, name }) => `${id} (${name})`)
        .join(", ");
      return said === shown
        ? []
        : [
            `${page}: the links of the top bar read "${said}", but the sections read "${shown}". Make the links equal the sections.`,
          ];
    }),
  );
});

test("the ID of each section is the slug of its title", () => {
  noBreach(
    pages.flatMap(({ page, sections }) =>
      sections.flatMap(({ id, name }) => {
        const wanted = idsForTitles[name]?.id ?? slugOf(name);
        return id === wanted
          ? []
          : [
              `${page}: the section "${name}" has the ID "${id}". Give it the ID "${wanted}".`,
            ];
      }),
    ),
  );
});

test("every title with an ID of its own is still on a page", () => {
  const titles = new Set(
    pages.flatMap(({ sections }) => sections.map(({ name }) => name)),
  );
  noBreach(
    Object.keys(idsForTitles)
      .filter((title) => !titles.has(title))
      .map(
        (title) =>
          `tests/source/pages.test.ts: no page has a section "${title}" now. Take it out of idsForTitles.`,
      ),
  );
});

test("each page of a part ends with In use and then Rules", () => {
  noBreach(
    pages.flatMap(({ page, name, sections }) => {
      const names = sections.map((section) => section.name);
      const wanted = pagesWithout.has(name) ? ["Rules"] : ["In use", "Rules"];
      const end = names.slice(-wanted.length);
      if (pagesWithout.has(name) && names.includes("In use")) {
        return [
          `${page}: the page has an "In use" section now. Take "${name}" out of pagesWithout in tests/source/pages.test.ts.`,
        ];
      }
      return end.join(" > ") === wanted.join(" > ")
        ? []
        : [
            `${page}: the page ends with "${end.join(" > ")}". End it with "${wanted.join(" > ")}".`,
          ];
    }),
  );
});

test("every page without In use is still a page", () => {
  const names = new Set(pages.map(({ name }) => name));
  noBreach(
    [...pagesWithout]
      .filter((name) => !names.has(name))
      .map(
        (name) =>
          `tests/source/pages.test.ts: there is no page "${name}" now. Take it out of pagesWithout.`,
      ),
  );
});
