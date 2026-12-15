import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import { buttonClasses } from "../source/components/button-classes.ts";
import { listClasses } from "../source/components/list-classes.ts";

// Every file of a part is read from the folder, so a new part is held to the same rules on the
// day it is added. The comments are cut away first, so a note about a rule is not a breach.
const folder = new URL("../source/components/", import.meta.url);

// The code of a file of the folder, with its comments cut away.
const uncommented = function uncommented(name: string): string {
  return readFileSync(new URL(name, folder), "utf8")
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
};

// The classes that the layers share stand in `layer.ts`, and the classes of a part that a server
// can call stand in `<part>-classes.ts`. They are held to the same rules.
const files = readdirSync(folder)
  .filter(
    (name) =>
      name.endsWith(".tsx") ||
      name.endsWith("-classes.ts") ||
      name === "layer.ts",
  )
  .map((name) => ({ name, code: uncommented(name) }));

// The text of a class starts after a space, a quote or the colon of a variant.
const classStart = "(?:^|[\\s\"'`:!(\\[])";

// Each match of a pattern in each file, as a line that names the file and the text.
const found = function found(pattern: RegExp): string[] {
  const global = new RegExp(
    pattern.source,
    `${pattern.flags.replace("g", "")}g`,
  );
  return files.flatMap(({ name, code }) =>
    [...code.matchAll(global)].map((match) => `${name}: ${match[0].trim()}`),
  );
};

// The quoted strings of a file, where the classes of a look stand.
const strings = function strings(code: string): string[] {
  return [...code.matchAll(/"([^"\n]*)"|`([^`]*)`/g)].map(
    (match) => match[1] ?? match[2] ?? "",
  );
};

const palette = [
  "slate",
  "gray",
  "zinc",
  "neutral",
  "stone",
  "red",
  "orange",
  "amber",
  "yellow",
  "lime",
  "green",
  "emerald",
  "teal",
  "cyan",
  "sky",
  "blue",
  "indigo",
  "violet",
  "purple",
  "fuchsia",
  "pink",
  "rose",
  "deep-tech-purple",
  "electric-blue",
  "digital-pink",
  "innovation-yellow",
];

test("the folder holds files of parts to check", () => {
  assert.ok(files.length > 0, "no .tsx file was found in the folder");
});

test("no part has a gradient, a glow or a shadow in its classes", () => {
  const classes = new RegExp(
    `${classStart}(?:shadow(?=[\\s"'\`-]|$)|shadow-|drop-shadow|bg-gradient|bg-linear|bg-radial|bg-conic|(?:from|via|to)-[a-z(\\[#]|blur(?=[\\s"'\`-]|$))\\S*`,
  );
  assert.deepEqual(found(classes), []);
});

test("no part types a gradient or a shadow as a value", () => {
  assert.deepEqual(
    found(/linear-gradient\(|radial-gradient\(|conic-gradient\(|box-shadow/),
    [],
  );
});

test("no part types a color", () => {
  const hex = /#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/i;
  const functions = /\b(?:rgba?|hsla?|oklch|oklab|lab)\(/;
  assert.deepEqual(found(hex), []);
  assert.deepEqual(found(functions), []);
});

test("no part retypes a color of the Tailwind palette", () => {
  const shade = new RegExp(
    `(?:^|[^a-z])(?:${palette.join("|")})-(?:50|[1-9]00|950)(?!\\d)`,
  );
  assert.deepEqual(found(shade), []);
});

// A family and a weight come from the tokens, through `font-sans`, `font-mono`, the weights of the
// theme or a text style, so no part names a typeface or a weight of its own.
test("no part types a font", () => {
  assert.deepEqual(found(new RegExp(`${classStart}font-\\[`)), []);
  assert.deepEqual(found(/fontFamily\s*:\s*["'`](?!var\(--font-)/), []);
  assert.deepEqual(
    found(/font-family\s*:(?!\s*(?:var\(--font-|inherit))[^;]+/),
    [],
  );
});

test("no part imports an icon library or a class merge helper", () => {
  // The file of the marks takes them from Lucide, and no part imports it itself.
  assert.deepEqual(found(/["']lucide-react["']/), [
    'icons.tsx: "lucide-react"',
  ]);
  assert.deepEqual(found(/import\s+(?:cn\b|\{[^}]*\bcn\b[^}]*\})/), []);
});

// A file that sets a width or a color for the focus outline must use the strong line and the focus
// role, and a file that only sets an offset passes, because it takes both from a base it imports.
test("every focus outline takes the strong line and the focus color", () => {
  const breaches = files.flatMap(({ name, code }) => {
    const sets = strings(code).filter((text) =>
      text
        .split(/\s+/)
        .some(
          (token) =>
            token.includes("focus-visible:outline") &&
            !/focus-visible:-?outline-offset/.test(token),
        ),
    );
    if (sets.length === 0) {
      return [];
    }
    const hasBoth = (text: string) =>
      text.includes("outline-(length:--line-strong)") &&
      text.includes("outline-focus");
    return sets
      .filter((text) => !hasBoth(text))
      .map((text) => `${name}: ${text}`);
  });
  assert.deepEqual(breaches, []);
});

// A part animates its colors, and the color of an outline is one of them. So the focus color
// is named at all times, and only the line waits for the focus. Named only on focus, the
// outline would start as the ink of the letters and fade to the focus color.
test("no part names the color of its focus outline only on focus", () => {
  assert.deepEqual(found(/focus-visible:outline-focus\S*/), []);
  const breaches = files.flatMap(({ name, code }) =>
    strings(code)
      .filter((text) => text.includes("focus-visible:outline-(length:"))
      .filter((text) => !text.split(/\s+/).includes("outline-focus"))
      .map((text) => `${name}: ${text}`),
  );
  assert.deepEqual(breaches, []);
});

// A text that a part joins with `buttonClasses.disabled`, in a list or in a call, takes the
// disabled look from it, so the two are read as one.
const inlineDisableClasses = function inlineDisableClasses(
  code: string,
): string {
  return code.replaceAll(
    /buttonClasses\.disabled,\s*"/g,
    `"${buttonClasses.disabled} `,
  );
};

test("every disabled look takes no pointer events and half opacity", () => {
  const breaches = files.flatMap(({ name, code }) =>
    strings(inlineDisableClasses(code))
      .filter((text) => text.includes("data-disabled:"))
      .filter(
        (text) =>
          !text.includes("data-disabled:pointer-events-none") ||
          !text.includes("data-disabled:opacity-50"),
      )
      .map((text) => `${name}: ${text}`),
  );
  assert.deepEqual(breaches, []);
});

// A time of motion is a token, such as duration-motion, and never a number typed in a part.
// A duration of nought stops the motion, as under a drag, and is no time to name.
test("no part types a time of motion", () => {
  assert.deepEqual(
    found(/(?:^|[\s"'`:])duration-(?!0(?=[\s"'`]|$))\d+\S*/),
    [],
  );
});

// A part that draws the touch box, the focus outline or the disabled look of the button takes it
// from `buttonClasses` by name, and never types the classes again, the parts of a list too.
test("no part types the touch box, the focus outline or the disabled look of the button again", () => {
  const breaches = files
    .filter(({ name }) => name !== "button-classes.ts")
    .flatMap(({ name, code }) =>
      strings(code).flatMap((text) => {
        const names = text.split(/\s+/);
        return Object.entries(buttonClasses)
          .filter(([, classes]) =>
            classes.split(" ").every((one) => names.includes(one)),
          )
          .map(([key]) => `${name}: types buttonClasses.${key}`);
      }),
    );
  assert.deepEqual(breaches, []);
});

// A boolean of a part's own starts with is or has, as hasHiddenLabel does, or with can where it
// says a move can be made. The names the platform and Base UI give a state keep their names, so
// a part reads as the element it stands for.
const platformNames = new Set(["disabled", "open", "defaultOpen"]);

test("every boolean of a part's own is named with is or has", () => {
  assert.deepEqual(
    found(/^\s+"?[A-Za-z]\w*"?\??: boolean;/m)
      .map((line) => {
        const [file = "", text = ""] = line.split(": ");
        return { file, name: text.replace(/["?]/g, "") };
      })
      .filter(
        ({ name }) =>
          !/^(?:is|has|can)[A-Z]/.test(name) && !platformNames.has(name),
      )
      .map(
        ({ file, name }) => `${file}: ${name} is a boolean without is or has`,
      ),
    [],
  );
});

// A mark of the set takes the stroke of the shared props, and a mark that takes its own says why
// in the comment over it, as the More dots do.
test("a mark with a stroke of its own says why", () => {
  const icons = readFileSync(new URL("icons.tsx", folder), "utf8");
  const owners = [...icons.matchAll(/^export const (\w+) = function/gm)].map(
    ([, name = ""]) => name,
  );
  for (const name of owners) {
    const start = icons.indexOf(`export const ${name} =`);
    const code = icons.slice(start, icons.indexOf("\n};", start));
    const comment =
      /(?:^|\n)((?:\/\/.*\n)+)$/.exec(icons.slice(0, start))?.[1] ?? "";
    if (/strokeWidth=\{/.test(code)) {
      assert.match(comment, /\bstroke\b/, `${name} says nothing of its stroke`);
    }
  }
});

// What a part hands down through a context is one object while what it holds stays the same,
// kept with `useMemo`, so every piece that reads it draws again only when something it reads has
// changed. An object or a list built in the value itself is new at every render.
test("no part builds the value of a context at every render", () => {
  assert.deepEqual(found(/\bvalue=\{\s*[{[]/), []);
});

// The Menu, the Select, the Combo box and the Command take the row, the label, the column of
// marks and the separator of a list from `listClasses` by name, and no file types a set of them
// again, in any order and with any classes beside them.
test("no part types a set of the classes of a list again", () => {
  const sets = Object.entries(listClasses)
    .map(([key, classes]) => ({ key, names: classes.split(" ") }))
    .filter((set) => set.names.length >= 3);
  const breaches = files
    .filter(({ name }) => name !== "list-classes.ts")
    .flatMap(({ name, code }) =>
      strings(code).flatMap((text) => {
        const typed = new Set(text.split(/\s+/));
        return sets
          .filter((set) => set.names.every((one) => typed.has(one)))
          .map((set) => `${name}: types listClasses.${set.key}`);
      }),
    );
  assert.deepEqual(breaches, []);
  for (const name of [
    "menu.tsx",
    "select.tsx",
    "combo-box.tsx",
    "command.tsx",
  ]) {
    const code = files.find((file) => file.name === name)?.code ?? "";
    for (const key of ["row", "rowInk", "label", "columnMark", "separator"]) {
      assert.match(
        code,
        new RegExp(`\\blistClasses\\.${key}\\b`),
        `${name} ${key}`,
      );
    }
  }
});

// A label in capitals takes `textClasses.capitals`, and never types the label style and the
// capitals again, the parts of a list too, which take it through their label.
test("no part types the label in capitals again", () => {
  const breaches = files
    .filter(({ name }) => name !== "text-classes.ts")
    .flatMap(({ name, code }) =>
      strings(code)
        .filter((text) => {
          const names = text.split(/\s+/);
          return names.includes("text-label") && names.includes("uppercase");
        })
        .map((text) => `${name}: ${text}`),
    );
  assert.deepEqual(breaches, []);
});

// The focus outline stands outside a part by the offset of the tokens, or inside it by one of
// their insets, each a utility such as outline-offset-focus-in-2. The pill tab and the item of
// the toggle group keep their own offsets of 1 and 0, which their files explain.
test("no part types the offset or an inset of the focus outline", () => {
  assert.deepEqual(found(/(?:^|[\s"'`:])-?outline-offset-[2-9]\S*/), []);
});

test("every part is a named function expression", () => {
  assert.deepEqual(found(/^\s*export\s+default\b/m), []);
  assert.deepEqual(found(/^\s*export\s+(?:async\s+)?function\b/m), []);
});

// The table of the folder: what every part holds, read from the folder, so a new part is held
// to all of it on the day its file is added, with no new test code. Each rule lists what a
// part does apart from it, with the reason. The reason is the part's own comment, or it names
// a fault of the part, which is fixed in the part and then taken out of the list. A record
// that no longer applies fails too, so the lists stay true.

// The files of the folder that are not parts, each with what it is. Every other `.tsx` file is a
// part, and every other `.ts` file is the measures of a part.
const notParts: Record<string, string> = {
  "button-classes.ts": "the classes of the button that other parts take",
  "button-group-classes.ts":
    "the classes of the Button group, which a server can call",
  "code-block-classes.ts":
    "the classes of the Code block, which a server can call",
  "code-block-copy.ts": "the copy of the Code block, in a file a test can run",
  "code-highlight.tsx":
    "the hook that colors code in the browser, and loads the highlighter only when it runs",
  "dialog-classes.ts":
    "the classes of the Dialog and the Alert dialog, which a server can use",
  "icon-measures.ts":
    "the sizes of an icon and the line of each, which the stylesheet of the components draws",
  "icons.tsx": "the marks the parts draw, which no part names as its own",
  "item-classes.ts": "the classes of the Item, which a server can call",
  "layer.ts": "the classes that every layer shares",
  "motion-icon-data.ts":
    "the shape of the Lottie file a Motion icon plays, in a file a test can run",
  "list-classes.ts":
    "the classes of the row, the label and the separator of a list, which a server can use",
  "one-time-code-classes.ts":
    "the classes of the One-time code, which a server can use",
  "pagination-state.ts":
    "the decision of a link of the Pagination, in a file a test can run",
  "sheet-classes.ts":
    "the sizes of the Sheet, shared with the Drawer, which a server can use",
  "slider-classes.ts": "the classes of the Slider, which a server can call",
  "toggle-classes.ts":
    "the classes of the Toggle and of the items of its group, which a server can call",
  "toggle-group-classes.ts":
    "the classes of the Toggle group, which a server can call",
  "status-marks.tsx": "the ink, the mark and the word of each status",
  "status-tile.tsx": "the tile that the Alert and the Toast draw a status in",
  "text-classes.ts": "the classes of words that the parts share",
  "window-width.ts":
    "the hook that tells a part which side of a width of the layout the window is on",
  "window-widths.ts":
    "the widths of the window from the layout tokens, as plain data",
};

// Every file of the folder, with its comments cut away.
const sources = readdirSync(folder)
  .filter((name) => /\.tsx?$/.test(name))
  .sort()
  .map((name) => ({ name, code: uncommented(name) }));

const isPart = function isPart(name: string): boolean {
  return name.endsWith(".tsx") && !Object.hasOwn(notParts, name);
};

// The names of the parts, such as "button" for `button.tsx`.
const parts = sources
  .map(({ name }) => name)
  .filter((name) => isPart(name))
  .map((name) => name.slice(0, -".tsx".length));

// The files that hold classes: every file but the measures, which hold numbers.
const classSources = sources.filter(
  ({ name }) => !name.endsWith("-measures.ts"),
);

// The messages of a rule for the breaches its list doesn't record, and for the records of the
// list that no breach needs any more. Each breach and each record is keyed by its file first.
const unrecorded = function unrecorded(
  breaches: Map<string, string>,
  recorded: Record<string, string>,
): string[] {
  const messages = [...breaches]
    .filter(([key]) => !Object.hasOwn(recorded, key))
    .map(([, message]) => message);
  const stale = Object.keys(recorded)
    .filter((key) => !breaches.has(key))
    .map(
      (key) =>
        `${key}: recorded apart from this rule, but it keeps the rule now. Take it out of the list.`,
    );
  return [...messages, ...stale];
};

test("every part has its measures and its test, and every other file says what it is", () => {
  const messages: string[] = [];
  for (const { name } of sources) {
    const part = name.replace(/-measures\.ts$/, "");
    const isMeasures = name.endsWith("-measures.ts") && parts.includes(part);
    if (!isPart(name) && !isMeasures && !Object.hasOwn(notParts, name)) {
      messages.push(
        `${name}: neither a part nor the measures of one. Name it \`<part>.tsx\` or \`<part>-measures.ts\`, or add it to \`notParts\` with what it is.`,
      );
    }
  }
  for (const part of parts) {
    if (!existsSync(new URL(`${part}-measures.ts`, folder))) {
      messages.push(
        `${part}.tsx: the part has no measures. Add \`${part}-measures.ts\` beside it, with the numbers its classes draw.`,
      );
    }
    if (!existsSync(new URL(`${part}.test.ts`, import.meta.url))) {
      messages.push(
        `${part}.tsx: the part has no test. Add \`tests/${part}.test.ts\`, which holds what the part does on its own.`,
      );
    }
  }
  for (const name of Object.keys(notParts)) {
    if (!sources.some((source) => source.name === name)) {
      messages.push(
        `${name}: \`notParts\` names a file the folder no longer holds. Take it out of the list.`,
      );
    }
  }
  assert.deepEqual(messages, []);
});

// The definitions of the folder, each keyed by its file and its name: every constant, and every
// key of a constant that is an object of classes, such as `buttonClasses.focus`. A definition
// runs from its first line to the next statement that starts at the edge of the line.
const definitions = new Map<string, { file: string; text: string }>();
// The file that exports each name.
const exporters = new Map<string, string>();
for (const { name: file, code } of classSources) {
  const starts = [
    ...code.matchAll(/^(?:export |const |let |type |import |[A-Z]\w*\.)/gm),
  ].map((start) => start.index);
  for (const [order, from] of starts.entries()) {
    const text = code.slice(from, starts[order + 1]);
    const head = /^(export )?const (\w+)/.exec(text);
    if (!head) {
      continue;
    }
    const name = head[2] ?? "";
    definitions.set(`${file} ${name}`, { file, text });
    if (head[1]) {
      exporters.set(name, file);
    }
    for (const key of text.matchAll(
      /^ {2}"?([\w-]+)"?:\s*("[^"]*"|`[^`]*`)/gm,
    )) {
      definitions.set(`${file} ${name}.${key[1] ?? ""}`, {
        file,
        text: key[2] ?? "",
      });
    }
  }
}

// The exported components of the parts, each with its own code, such as `Button` in
// `button.tsx`.
const components = classSources
  .filter(({ name }) => isPart(name))
  .flatMap(({ name: file, code }) =>
    [...code.matchAll(/^export const (\w+) = function \1\b/gm)].map(
      ([, name = ""]) => ({
        file,
        name,
        body: definitions.get(`${file} ${name}`)?.text ?? "",
      }),
    ),
  );

test("the folder holds exported components to check", () => {
  assert.ok(components.length > 0, "no exported component was found");
});

// Both forms of the name of the props exist because of the long-letter rule: a name that ends
// in d, f, h, l, k or b takes `PropsFor` before it, and any other takes `Props` after it.
test("every component exports the type of its props, and types its props with it", () => {
  const messages = components.flatMap(({ file, name, body }) => {
    const code = sources.find((source) => source.name === file)?.code ?? "";
    const forms = /[dfhlkb]$/.test(name)
      ? [`PropsFor${name}`]
      : [`${name}Props`, `PropsFor${name}`];
    const type = forms.find((form) =>
      new RegExp(`^export type ${form}\\b`, "m").test(code),
    );
    if (type === undefined) {
      return [
        `${file}: ${name} has no exported type of its props. Export \`${forms.join("` or `")}\`.`,
      ];
    }
    if (!new RegExp(`\\b${type}\\b`).test(body)) {
      return [
        `${file}: ${name} doesn't type its props. Type them with \`${type}\`.`,
      ];
    }
    return [];
  });
  assert.deepEqual(messages, []);
});

// The roots and the providers of Base UI that render no element of their own: only a context
// and their children. They are read from Base UI's own code, which renders an element through
// `useRenderElement`, so a newer release that draws one is known on the day it comes.
const baseUi = new URL("../", import.meta.resolve("@base-ui/react/menu"));
const drawsNoElement = function drawsNoElement(
  module: string,
  piece: string,
): boolean {
  if (!["Root", "SubmenuRoot", "Provider"].includes(piece)) {
    return false;
  }
  const index = readFileSync(
    new URL(`${module}/index.parts.mjs`, baseUi),
    "utf8",
  );
  const [, path = ""] =
    new RegExp(`export \\{ \\w+ as ${piece} \\} from "([^"]+)"`).exec(index) ??
    [];
  assert.notEqual(path, "", `${module} exports no ${piece}`);
  const code = readFileSync(new URL(`${module}/${path}`, baseUi), "utf8");
  return !/\buseRenderElement\(/.test(code);
};

// The contexts of the folder, which render no element either.
const contexts = new Set(
  sources.flatMap(({ code }) =>
    [...code.matchAll(/\bconst (\w+) =\s*createContext\b/g)].map(
      ([, name = ""]) => name,
    ),
  ),
);

// Whether a component draws no element at all: every element it renders is a context of the
// folder or a root of Base UI that renders none, such as the Dialog, which only holds whether
// the dialog is open.
const drawsNothing = function drawsNothing(
  file: string,
  body: string,
): boolean {
  const code = sources.find((source) => source.name === file)?.code ?? "";
  const modules = new Map(
    [
      ...code.matchAll(
        /import \{ \w+ as (\w+) \} from "@base-ui\/react\/([\w-]+)";/g,
      ),
    ].map(([, alias = "", module = ""]) => [alias, module]),
  );
  const tags = [...body.matchAll(/(?<![\w$])<([A-Za-z][\w.]*)(?=[\s/>])/g)].map(
    ([, tag = ""]) => tag,
  );
  return (
    tags.length > 0 &&
    tags.every((tag) => {
      const [owner = "", piece] = tag.split(".");
      if (contexts.has(owner)) {
        return piece === undefined || piece === "Provider";
      }
      const module = modules.get(owner);
      return (
        module !== undefined &&
        piece !== undefined &&
        drawsNoElement(module, piece)
      );
    })
  );
};

const drawingNothing = components.filter(({ file, body }) =>
  drawsNothing(file, body),
);

test("the folder holds components that draw nothing, read from Base UI", () => {
  const names = drawingNothing.map(({ file, name }) => `${file} ${name}`);
  for (const name of [
    "dialog.tsx Dialog",
    "menu.tsx MenuInner",
    "select.tsx Select",
  ]) {
    assert.ok(names.includes(name), name);
  }
  // The root of the Collapsible renders an element, so it is not among them.
  assert.ok(!names.includes("collapsible.tsx Collapsible"));
});

// A `data-slot` on a component that draws no element never reaches the page.
test("a component that draws nothing sets no data-slot", () => {
  assert.deepEqual(
    drawingNothing
      .filter(({ body }) => /\bdata-slot=|"data-slot":/.test(body))
      .map(
        ({ file, name }) =>
          `${file}: ${name} draws no element, so its \`data-slot\` never reaches the page.`,
      ),
    [],
  );
});

// A component that draws an element sets `data-slot` on it, so a page, a test and a group around
// it find it. The Badge and the links of the Trail and the Pagination set it another way: Base
// UI's `useRender` draws them, and it writes each key of its `state` as a data attribute, so
// `slot: "badge"` becomes `data-slot="badge"`. A component drawn as another component of the
// folder carries the slot of that one, as Previous and Next of the Pagination carry the slot of
// its link. A component of the folder that draws nothing, such as the Dialog, is passed over for
// the first one inside it, as the Dialog of the Command is drawn by its content.
const setsSlot = function setsSlot(body: string): boolean {
  if (
    /\bdata-slot=|"data-slot":/.test(body) ||
    (/\buseRender\(/.test(body) && /\bslot: "[\w-]+"/.test(body))
  ) {
    return true;
  }
  const drawn = [...body.matchAll(/(?<![\w$])<([A-Z]\w*)(?=[\s/>])/g)]
    .map(([, tag = ""]) =>
      components.find((component) => component.name === tag),
    )
    .find(
      (component) =>
        component === undefined ||
        !drawsNothing(component.file, component.body),
    );
  return drawn !== undefined && setsSlot(drawn.body);
};

test("every component that draws an element sets its data-slot", () => {
  assert.deepEqual(
    components
      .filter(({ file, body }) => !drawsNothing(file, body) && !setsSlot(body))
      .map(
        ({ file, name }) =>
          `${file}: ${name} sets no \`data-slot\`. Set \`data-slot="<part>-<piece>"\` on the element it draws.`,
      ),
    [],
  );
});

// The text of some code with every definition of the folder it names, and every definition
// those name in turn, so the classes a component takes from a shared place are read with it.
const expanded = function expanded(
  file: string,
  text: string,
  seen = new Set<string>(),
): string {
  const pieces = [text];
  for (const [, name = "", key] of text.matchAll(
    /\b([A-Za-z_]\w*)(?:\.(\w+))?/g,
  )) {
    const home = definitions.has(`${file} ${name}`)
      ? file
      : exporters.get(name);
    if (home === undefined) {
      continue;
    }
    const member = `${home} ${name}.${key ?? ""}`;
    const id = definitions.has(member) ? member : `${home} ${name}`;
    const definition = definitions.get(id);
    if (definition && !seen.has(id)) {
      seen.add(id);
      pieces.push(expanded(definition.file, definition.text, seen));
    }
  }
  return pieces.join("\n");
};

// The pieces of Base UI that take a press or the keyboard focus, by the name of their module and
// of the piece, such as "menu.Item".
const piecesThatTakeFocus = [
  /\.(?:Trigger|SubmenuTrigger|Close|Link|LinkItem)$/,
  /^(?:menu|context-menu|select)\.(?:Item|CheckboxItem|RadioItem)$/,
  /^tabs\.(?:Tab|Panel)$/,
  /^slider\.Thumb$/,
  /^(?:checkbox|radio|switch)\.Root$/,
  /^otp-field\.Input$/,
  /^(?:button|input|toggle)$/,
];

// Whether a component draws an element that takes a press or the focus: a piece of Base UI above,
// an element of HTML that does, an element in the tab order, an element that a caller can swap
// for a link or a button through `useRender`, or another component of the folder that does.
const takesFocus = function takesFocus(file: string, body: string): boolean {
  const code = sources.find((source) => source.name === file)?.code ?? "";
  const modules = new Map<string, string>();
  for (const [, names = "", place = ""] of code.matchAll(
    /^import \{([^}]*)\} from "@base-ui\/react\/([\w-]+)"/gm,
  )) {
    for (const [, name = "", alias] of names.matchAll(/(\w+)(?: as (\w+))?/g)) {
      modules.set(alias ?? name, place);
    }
  }
  if (
    /<(?:a|button|input|select|textarea)\b|\btabIndex\b|\buseRender\(/.test(
      body,
    )
  ) {
    return true;
  }
  return [...body.matchAll(/<([A-Z]\w*)(?:\.(\w+))?/g)].some(
    ([, name = "", piece]) => {
      const place = modules.get(name);
      if (place !== undefined) {
        const id = piece === undefined ? place : `${place}.${piece}`;
        return piecesThatTakeFocus.some((pattern) => pattern.test(id));
      }
      const other = components.find((component) => component.name === name);
      return other !== undefined && takesFocus(other.file, other.body);
    },
  );
};

// The components that take a press or the focus and draw a look of their own. One that sets no
// class draws nothing: the element a caller passes through `render` draws the outline and the
// touch target, such as a Button.
const pressable = components
  .filter(({ file, body }) => takesFocus(file, body))
  .filter(({ body }) => /\bclassName\b/.test(body))
  .map((component) => ({
    ...component,
    classes: expanded(component.file, component.body),
  }));

test("the folder holds components that take a press or the focus", () => {
  assert.ok(pressable.length > 0, "no such component was found");
});

// The rows of the Menu and of the Select.
const menuRow =
  "A row of a menu: the solid field of the row under the keyboard is its focus mark (menu.tsx).";
const selectRow =
  "A row of a select: the solid field of the row under the keyboard is its focus mark (select.tsx).";

const withoutOutline: Record<string, string> = {
  "menu.tsx MenuItem": menuRow,
  "menu.tsx MenuItemLink": menuRow,
  "menu.tsx MenuInnerTrigger": menuRow,
  "menu.tsx MenuCheck": menuRow,
  "menu.tsx MenuRadioItem": menuRow,
  "select.tsx SelectItem": selectRow,
  "code-block.tsx ContentForCodeBlock":
    "The code scrolls inside the block, so the block draws the outline around it, where no line of the code covers it (code-block-classes.ts).",
};

// The focus outline is the button's: its color named at all times, and its line, the strong
// line, waiting for the focus, on the element itself or on one inside it (`has-focus-visible:`).
// A line that waits for the focus to be away (`not-focus-visible:`) is no focus outline.
test("every component that takes a press or the focus draws the focus outline", () => {
  const breaches = new Map(
    pressable
      .filter(
        ({ classes }) =>
          !/(?:^|[\s"'`])outline-focus(?=[\s"'`]|$)/m.test(classes) ||
          !/(?:^|[\s"'`])(?!\S*\bnot[-(])\S*focus-visible\S*:outline-\(length:--line-strong\)/m.test(
            classes,
          ),
      )
      .map(({ file, name }) => [
        `${file} ${name}`,
        `${file}: ${name} takes a press or the focus, and draws no focus outline. Give it \`buttonClasses.focus\`.`,
      ]),
  );
  assert.deepEqual(unrecorded(breaches, withoutOutline), []);
});

const rowsStacked =
  "Rows stand stacked with no room between them, so a taller target would cover the row beside it";

const withoutBoxForTouch: Record<string, string> = {
  "menu.tsx MenuItem": `${rowsStacked} (menu.tsx).`,
  "menu.tsx MenuItemLink": `${rowsStacked} (menu.tsx).`,
  "menu.tsx MenuInnerTrigger": `${rowsStacked} (menu.tsx).`,
  "menu.tsx MenuCheck": `${rowsStacked} (menu.tsx).`,
  "menu.tsx MenuRadioItem": `${rowsStacked} (menu.tsx).`,
  "select.tsx SelectItem": `${rowsStacked} (select.tsx).`,
  "accordion.tsx AccordionTrigger":
    "The trigger is the full width and at least 56 pixels tall, more than the target.",
  "context-menu.tsx ContextMenuTrigger":
    "The area has no look of its own: the caller gives it a width and a height.",
  "dialog.tsx DialogBody":
    "The body takes the keyboard, so the arrow keys scroll it. It takes no press.",
  "code-block.tsx ContentForCodeBlock":
    "The code takes the keyboard, so the arrow keys scroll it. It takes no press.",
  "sheet.tsx SheetBody":
    "The body takes the keyboard, so the arrow keys scroll it. It takes no press.",
  "tabs.tsx TabsContent":
    "A panel takes the focus because Base UI puts it in the tab order. It takes no press.",
  "multi-line-input.tsx MultiLineInput":
    "It starts at a few lines, at least 96 pixels tall (`min-h-24`), more than the target.",
  "hover-card.tsx TriggerForHoverCard":
    "No reason in its comment, so a fault to fix or to explain there: a link in a line of text, with no box.",
  "input.tsx Input":
    "No reason in its comment, so a fault to fix or to explain there: a field 40 pixels tall, with no box.",
  "input-group.tsx InputGroupInput":
    "No reason in its comment, so a fault to fix or to explain there: the Input, inside the line of the group.",
  "native-select.tsx NativeSelect":
    "No reason in its comment, so a fault to fix or to explain there: a field 40 pixels tall, with no box.",
  "one-time-code.tsx OneTimeCodeInput":
    "An input draws no box of its own: the group takes a press above and below each character and hands it on (one-time-code.tsx).",
  "table.tsx Table":
    "The region takes the keyboard, so the arrow keys scroll the table. It takes no press.",
};

// The touch target is the button's: on a touch screen an unseen box, centered on the part, never
// under 44 pixels high. A part that stands side by side with its neighbors keeps its own width,
// so the width is held by the test of each part.
test("every component that takes a press has the touch target of 44 pixels", () => {
  const breaches = new Map(
    pressable
      .filter(
        ({ classes }) => !/pointer-coarse:\S*after:min-h-11/.test(classes),
      )
      .map(({ file, name }) => [
        `${file} ${name}`,
        `${file}: ${name} takes a press, and has no touch target of 44 pixels. Give it \`buttonClasses.touch\`, or record why it stands without one.`,
      ]),
  );
  assert.deepEqual(unrecorded(breaches, withoutBoxForTouch), []);
});

// The class of a token, after its variants: `opacity-50` in `data-disabled:opacity-50`. A colon
// inside brackets or parentheses belongs to the class or to a variant, never between the two.
const utilityOf = function utilityOf(token: string): string {
  let depth = 0;
  let start = 0;
  for (const [index, character] of [...token].entries()) {
    if (character === "[" || character === "(") {
      depth += 1;
    } else if (character === "]" || character === ")") {
      depth -= 1;
    } else if (character === ":" && depth === 0) {
      start = index + 1;
    }
  }
  return token.slice(start);
};

// The tokens of the quoted strings of a file, each with its variants and its class.
const tokensOf = function tokensOf(code: string) {
  return strings(code)
    .flatMap((text) => text.split(/\s+/))
    .filter((token) => token.length > 0)
    .map((token) => {
      const utility = utilityOf(token);
      return {
        token,
        utility,
        variants: token.slice(0, token.length - utility.length),
      };
    });
};

const fromNativeButton =
  "A badge that is a button through `render` is disabled by the native attribute, which sets no `data-disabled`. Its comment doesn't say so.";
const fromNativeControl =
  "The multi-line input and the native select hand `disabled` to the element of HTML through `render`, so the field reads the native state. Its comment doesn't say so.";
const fromGroup =
  "The group dims what is inside it at once, from the control, disabled in either form (input-group.tsx).";

const formsForDisabled: Record<string, string> = {
  "badge.tsx disabled:pointer-events-none": fromNativeButton,
  "badge.tsx disabled:opacity-50": fromNativeButton,
  "input.tsx disabled:pointer-events-none": fromNativeControl,
  "input.tsx disabled:opacity-50": fromNativeControl,
  "input-group.tsx has-[[data-slot=input-group-control]:disabled]:pointer-events-none":
    fromGroup,
  "input-group.tsx has-[[data-slot=input-group-control]:disabled]:opacity-50":
    fromGroup,
  "input-group.tsx disabled:opacity-100": fromGroup,
  "native-select.tsx group-has-disabled/native-select:opacity-50":
    "The chevron beside the native select dims with it, from the state of the element of HTML.",
};

// A part that can't be used reads it from `data-disabled`, which Base UI sets, on itself or on
// an element around it (`in-data-disabled:`). A look under `disabled:`, `aria-disabled:` or
// another form reads a state that Base UI doesn't hold, so it fails, unless it is recorded.
test("the look of a part that can't be used reads data-disabled", () => {
  const breaches = new Map(
    classSources.flatMap(({ name: file, code }) =>
      tokensOf(code)
        .filter(({ variants }) =>
          variants.replace(/data-disabled/g, "").includes("disabled"),
        )
        .map(({ token }) => [
          `${file} ${token}`,
          `${file}: \`${token}\` reads a disabled state that is not \`data-disabled\`. Write it under \`data-disabled:\`, as \`buttonClasses.disabled\` does.`,
        ]),
    ),
  );
  assert.deepEqual(unrecorded(breaches, formsForDisabled), []);
});

// A value typed in a class: a length, a number or a calculation in square brackets, as a value
// or as a breakpoint. A bracket that only passes a variable, of Tailwind (`--spacing(4)`) or of
// Base UI (`var(--anchor-width)`), types nothing: the variables are cut away first, and what is
// left types a value where it holds a digit or a function of math. The name of a role types
// nothing, so a record names every role at once, as `var(--role-*)`.
const valuesTyped = function valuesTyped(code: string) {
  return tokensOf(code).flatMap(({ utility, variants }) => {
    const value = /^(?:[\w-]*-)?\[(.*)\](?:\/\S*)?!?$/.exec(utility)?.[1];
    const left = (value ?? "")
      .replace(/var\(--[\w-]+\)/g, "")
      .replace(/--spacing\([\d.]+\)/g, "")
      .replace(/--[\w-]+/g, "");
    const isTyped = /\d|\b(?:calc|min|max|clamp)\(/.test(left);
    const isBreakpoint = /(?:^|:)@?(?:min|max)-\[[^\]]*\d/.test(variants);
    if (!isTyped && !isBreakpoint) {
      return [];
    }
    // A class can type both at once, a breakpoint and a value. Each is recorded on its own.
    return [
      ...(isTyped ? [utility] : []),
      ...(isBreakpoint ? [variants] : []),
    ].map((typed) => typed.replace(/var\(--role-[\w-]+\)/g, "var(--role-*)"));
  });
};

const glassPanel =
  "The panel is the ground at 82 percent with a blur of 14 pixels, the field of the top bar.";
const lessTheRoom =
  "As wide as the window less 16 pixels each side, and never taller than the window less those.";
const drawerSwipe =
  "Base UI writes the variables of the swipe, and the drawer moves from them, past its edge by 2 pixels.";
const cornerJoined =
  "The corner of the container less its line, so a joined item stands inside the round corner.";
const inlineControl =
  "An inline control stands in a column of its own width, and the label takes the rest of the row.";
const sheetEdge =
  "The height is the window less 64 pixels, and the room keeps clear of the home bar and the notch.";

const reasonForTrack =
  "An ink that stays the same in every theme draws the empty track from itself, as a wash of 20 percent, so the filled part reaches three to one against it.";

const markerInEm =
  "The room of a Marker is a share of the size of the type it marks, in em, so it grows with that type.";

const valuesApart: Record<string, string> = {
  "code-block-classes.ts grid-cols-[auto_minmax(0,2fr)]":
    "The numbers of the lines take the room they need and the code takes the rest: no utility of Tailwind CSS names that pair of columns.",
  "marker.tsx px-[0.2em]": markerInEm,
  "marker.tsx py-[0.04em]": markerInEm,
  "marker.tsx rounded-[0.14em]": markerInEm,
  "marker.tsx px-[0.14em]": markerInEm,
  "marker.tsx pt-[0.04em]": markerInEm,
  "marker.tsx pb-[0.06em]": markerInEm,
  "marker.tsx leading-[0.98]":
    "A tight Marker sets its own line a little under the size of its type, so its box hugs the letters.",
  "marker.tsx w-[1.2em]": markerInEm,
  "marker.tsx rounded-[0.12em]": markerInEm,
  "list-classes.ts my-[4.5px]":
    "The room around the hairline of a separator: 4.5 pixels above and below a line of one make a separator of 10 pixels, as the owner set it. No step of space is 4.5 pixels.",
  "check.tsx rounded-[calc(var(--radius-control)/2)]":
    "The corner is half the corner of a control: no utility draws half of it.",
  "dialog-classes.ts max-h-[calc(100dvh-2rem)]": lessTheRoom,
  "dialog-classes.ts w-[calc(100%-2rem)]": lessTheRoom,
  "drawer.tsx [--drawer-rest:translate3d(0,calc(var(--drawer-snap-point-offset,0px)+var(--drawer-swipe-movement-y,0px)),0)]":
    drawerSwipe,
  "drawer.tsx [--drawer-rest:translate3d(var(--drawer-swipe-movement-x,0px),0,0)]":
    drawerSwipe,
  "drawer.tsx [--drawer-away:translate3d(0,calc(100%+2px),0)]": drawerSwipe,
  "drawer.tsx [--drawer-away:translate3d(0,calc(-100%-2px),0)]": drawerSwipe,
  "drawer.tsx [--drawer-away:translate3d(calc(-100%-2px),0,0)]": drawerSwipe,
  "drawer.tsx [--drawer-away:translate3d(calc(100%+2px),0,0)]": drawerSwipe,
  "drawer.tsx duration-[calc(var(--drawer-swipe-strength,1)*var(--transition-duration-slide))]":
    "After a swipe the drawer travels on as fast as the finger let it go: Base UI scales the time.",
  "drawer.tsx opacity-[calc(1-var(--drawer-swipe-progress,0))]":
    "The scrim fades as the drawer is dragged toward its edge.",
  "field.tsx grid-cols-[auto_minmax(0,1fr)]": inlineControl,
  "field.tsx grid-cols-[minmax(0,1fr)_auto]": inlineControl,
  "hint.tsx max-w-[min(--spacing(80),var(--available-width))]":
    "At most 320 pixels wide, and in a narrow window as wide as the room the window leaves.",
  "layer.ts backdrop-blur-[14px]": glassPanel,
  "navigation-menu.tsx max-h-[calc(var(--available-height)_-_2px)]":
    "The links never reach past the room Base UI measures, less the line of the popup.",
  "navigation-menu.tsx max-w-[calc(var(--available-width)_-_2px)]":
    "The links never reach past the room Base UI measures, less the line of the popup.",
  "select.tsx min-w-[max(var(--anchor-width),--spacing(48))]":
    "At least as wide as its trigger, and never narrower than the panel of the Menu, 192 pixels.",
  "sheet-classes.ts h-[calc(100dvh-(--spacing(16)))]": sheetEdge,
  "sheet-classes.ts max-h-[calc(100dvh-(--spacing(16)))]": sheetEdge,
  "sheet-classes.ts pb-[calc(--spacing(6)+env(safe-area-inset-bottom))]":
    sheetEdge,
  "sheet-classes.ts pt-[calc(--spacing(6)+env(safe-area-inset-top))]":
    sheetEdge,
  "progress.tsx [--progress-track:color-mix(in_srgb,var(--role-*)_20%,transparent)]":
    reasonForTrack,
  "slider-classes.ts [--slider-track:color-mix(in_srgb,var(--role-*)_20%,transparent)]":
    reasonForTrack,
  "toggle-classes.ts [--toggle-quiet-ink:color-mix(in_srgb,var(--role-*)_72%,transparent)]":
    "The quiet ink of an ink that stays the same in every theme is that ink, thinned.",
  "toggle-group-classes.ts rounded-l-[calc(var(--radius-control)-1px)]":
    cornerJoined,
  "toggle-group-classes.ts rounded-r-[calc(var(--radius-control)-1px)]":
    cornerJoined,
  "toggle-group-classes.ts rounded-t-[calc(var(--radius-control)-1px)]":
    cornerJoined,
  "toggle-group-classes.ts rounded-b-[calc(var(--radius-control)-1px)]":
    cornerJoined,
};

test("every value typed in a class is recorded with its file and its reason", () => {
  const breaches = new Map(
    classSources.flatMap(({ name: file, code }) =>
      valuesTyped(code).map((value) => [
        `${file} ${value}`,
        `${file}: \`${value}\` types a value in a class. Take it from the theme, or record it in \`valuesApart\` with its reason.`,
      ]),
    ),
  );
  assert.deepEqual(unrecorded(breaches, valuesApart), []);
});

const errorsFromOneAttribute: Record<string, string> = {
  "slider-classes.ts":
    "The slider turns the `aria-invalid` it is given into `data-invalid` on its root, so its look reads only that.",
};

// A part reads an error from `aria-invalid`, which a caller sets, and from `data-invalid`, which
// Base UI sets where a field marks the part, on the part, on an element around it (`in-`) or on
// one inside it (`has-[…]`). Every look of an error is written for both, so the two never part.
// The place can differ between the two, so `in-` is not held: a radio reads `data-invalid` on
// itself and `aria-invalid` on its group.
// A part of a form that reads no error itself takes the classes of `inputVariants`.
test("a part reads an error from aria-invalid and data-invalid, and from both alike", () => {
  const breaches = new Map<string, string>();
  for (const { name: file, code } of classSources) {
    const sides = new Map<string, Set<string>>();
    for (const { token, variants } of tokensOf(code)) {
      if (!variants.includes("invalid")) {
        continue;
      }
      const other = variants.replace(
        /\[(?:aria|data)-invalid(?:=true)?\]|(?:aria|data)-invalid/g,
        "",
      );
      if (other.includes("invalid")) {
        breaches.set(
          `${file} ${token}`,
          `${file}: \`${token}\` reads an error from another form. Read it from \`aria-invalid\` and \`data-invalid\`.`,
        );
        continue;
      }
      const look = token
        .replace(/\[(?:aria|data)-invalid(?:=true)?\]/g, "[invalid]")
        .replace(/(?:in-)?(?:aria|data)-invalid/g, "invalid");
      const side = token.includes("aria-invalid") ? "aria" : "data";
      sides.set(look, new Set([...(sides.get(look) ?? []), side]));
    }
    const alone = [...sides].filter(([, kinds]) => kinds.size === 1);
    if (alone.length > 0) {
      breaches.set(
        file,
        `${file}: \`${alone.map(([look]) => look).join("`, `")}\` reads an error from one attribute only. Write each for \`aria-invalid\` and for \`data-invalid\`.`,
      );
    }
  }
  assert.deepEqual(unrecorded(breaches, errorsFromOneAttribute), []);
});
