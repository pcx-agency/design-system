import assert from "node:assert/strict";
import { test } from "node:test";

import { pagePaths, pagesAddress } from "./pages.ts";

// The policy blocks every inline handler, such as an onclick attribute, so a page that wrote one
// would lose it without a word. Each page is read as the server sends it: the header holds the
// rule, and no tag outside a script carries a handler.
const handler = /<[a-z][^>]*?\s(on[a-z]+)\s*=/gi;

for (const pagePath of pagePaths) {
  test(`${pagePath} blocks inline handlers and writes none`, async () => {
    const response = await fetch(pagesAddress + pagePath);
    assert.equal(response.status, 200);
    assert.match(
      response.headers.get("content-security-policy") ?? "",
      /(^|;)\s*script-src-attr 'none'\s*(;|$)/,
    );
    const tags = (await response.text()).replaceAll(
      /<script\b[^>]*>[\s\S]*?<\/script>/gi,
      "<script></script>",
    );
    const handlers = [...tags.matchAll(handler)].map(([match]) =>
      match.slice(0, 80),
    );
    assert.deepEqual(handlers, []);
  });
}
