import assert from "node:assert/strict";
import { after, before, test } from "node:test";

import type { Browser, Page } from "playwright-core";

import { openBrowser, pagePaths, pagesAddress } from "./pages.ts";

// The policy blocks every inline handler, such as an onclick attribute, so a page that wrote one
// would lose it without a word. Each page is read as the server sends it: the header holds the
// rule, and no element carries a handler.

let browser: Browser;
let page: Page;

before(async () => {
  browser = await openBrowser();
  page = await browser.newPage();
});

after(async () => {
  await browser.close();
});

// The inline handlers of a page, each as its element and its name. The parser of Chrome reads
// the page, so a tag is read the way a browser reads it, and it runs no script of the page. The
// content of a template is read too, since a script may copy it into the page.
const handlersIn = async function handlersIn(html: string) {
  return page.evaluate((text) => {
    const found: string[] = [];
    const read = (root: ParentNode) => {
      for (const element of root.querySelectorAll("*")) {
        for (const name of element.getAttributeNames()) {
          if (name.toLowerCase().startsWith("on")) {
            found.push(`<${element.localName} ${name}>`);
          }
        }
        if (element instanceof HTMLTemplateElement) read(element.content);
      }
    };
    read(new DOMParser().parseFromString(text, "text/html"));
    return found;
  }, html);
};

test("the reader finds a handler only where a browser reads one", async () => {
  const cases: [string, string[]][] = [
    ['<div title="Use onload=setup">x</div>', []],
    ['<button title=">" onclick="run()">Go</button>', ["<button onclick>"]],
    ["<img src=a.png ONERROR=run()>", ["<img onerror>"]],
    ['<script>const s = "</scripture><b onclick=x>";</script>', []],
    ["<iframe><button onclick=x></button></iframe>", []],
    ["<!-- <a onclick=x> --><a href=y>z</a>", []],
    ["İ<button onclick=x>Go</button>", ["<button onclick>"]],
    ["<template><p onmouseover=x>a</p></template>", ["<p onmouseover>"]],
    ['<svg><circle onclick="x"></circle></svg>', ["<circle onclick>"]],
  ];
  for (const [html, expected] of cases) {
    assert.deepEqual(await handlersIn(html), expected, html);
  }
});

for (const pagePath of pagePaths) {
  test(`${pagePath} blocks inline handlers and writes none`, async () => {
    const response = await fetch(pagesAddress + pagePath);
    assert.equal(response.status, 200);
    assert.match(
      response.headers.get("content-security-policy") ?? "",
      /(^|;)\s*script-src-attr 'none'\s*(;|$)/,
    );
    assert.deepEqual(await handlersIn(await response.text()), []);
  });
}
