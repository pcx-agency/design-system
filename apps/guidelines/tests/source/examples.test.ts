import { strict as assert } from "node:assert";
import { test } from "node:test";

import { codeFiles, noBreach, piecesOf, sourceText } from "./website.ts";

// The stylesheets of the package, as the stylesheet of this website imports them: a project
// needs all of them, in this order, so every example of a stylesheet that imports the package
// shows the same list.
const importsOf = (text: string) =>
  [...text.matchAll(/@import "([^"]+)";/g)].map(([, name]) => name ?? "");

const website = importsOf(sourceText("app/globals.css"));

test("every example of a stylesheet imports the stylesheets of the package as the website does", () => {
  assert.ok(website.includes("@pcx.agency/design-system/theme.css"));
  const examples = codeFiles.flatMap((file) =>
    piecesOf(file)
      .filter(({ text }) =>
        text.includes('@import "@pcx.agency/design-system/'),
      )
      .map(({ line, text }) => ({ file, line, text })),
  );
  assert.ok(examples.length > 0);
  noBreach(
    examples
      .map((example) => ({ ...example, imports: importsOf(example.text) }))
      .filter(({ imports }) => imports.join() !== website.join())
      .map(
        ({ file, line, imports }) =>
          `${file}:${line}: the example imports ${imports.length} stylesheets, where the website imports ${website.length}, in order.`,
      ),
  );
});
