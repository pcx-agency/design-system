import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { test } from "node:test";

import {
  devicesForBackgrounds,
  backgrounds,
  backgroundsFor,
  compact,
  cornerScaleVariable,
  desktop,
  edgeMeasures,
  families,
  focusSteps,
  looks,
  namesForBackgrounds,
  namesForFamilies,
  namesForFields,
  namesForLooks,
  pagesFor,
  portrait,
  sceneMeasures,
  sceneParts,
  sceneVariable,
  templateNames,
  templates,
} from "../source/cinematic/rules.ts";

// A cinematic scene is data: the format, ten templates, five color families, four backgrounds,
// two looks and the tokens of each measure. These tests hold the data to the rules of PCX:
// every number even or 5, every variable and device one the stylesheets define, one family for
// a scene, and no shadow, glow or gradient in any template, background or look.

// The stylesheets of the package, without their comments: the theme the package generates and
// the stylesheets written by hand. Slate is the scale of Tailwind CSS, which the design system
// keeps, so its steps stand in the theme of Tailwind.
const sourceFolder = new URL("../source/", import.meta.url);
const withoutComments = function withoutComments(text: string): string {
  return text.replaceAll(/\/\*[\s\S]*?\*\//g, "");
};
const stylesheets = withoutComments(
  [
    readFileSync(new URL("../generated/theme.css", import.meta.url), "utf8"),
    ...readdirSync(sourceFolder)
      .filter((name) => name.endsWith(".css"))
      .map((name) => readFileSync(new URL(name, sourceFolder), "utf8")),
  ].join("\n"),
);
const slateSheet = withoutComments(
  readFileSync(
    new URL("../node_modules/tailwindcss/theme.css", import.meta.url),
    "utf8",
  ),
);

const isDefined = function isDefined(variable: string, sheet: string) {
  return new RegExp(`${variable}\\s*:`).test(sheet);
};

// Every number of a value, however deep it stands. The page of a place counts the pages of a
// shot and measures nothing, so it is left out, as the shots tool leaves it out.
const numbersOf = function numbersOf(value: unknown): number[] {
  if (typeof value === "number") {
    return [value];
  }
  if (Array.isArray(value)) {
    return value.flatMap(numbersOf);
  }
  if (typeof value === "object" && value !== null) {
    return Object.entries(value).flatMap(([key, inner]) =>
      key === "page" ? [] : numbersOf(inner),
    );
  }
  return [];
};

// A number is even, or it is 5. A decimal is exact and ends in 5, such as 2.5.
const isEvenOrFive = function isEvenOrFive(value: number): boolean {
  const text = String(Math.abs(value));
  if (text.includes(".")) {
    return text.endsWith("5");
  }
  return Math.abs(value) % 2 === 0 || Math.abs(value) === 5;
};

test("the templates, families, fields, backgrounds and looks have exactly these names", () => {
  const ten = [
    "angle",
    "front",
    "isometric",
    "close",
    "stack",
    "row",
    "overlap",
    "fan",
    "wall",
    "pair",
  ];
  assert.deepEqual(
    templates.map((template) => template.name),
    ten,
  );
  assert.deepEqual([...templateNames], ten);
  const five = [
    "deep-tech-purple",
    "electric-blue",
    "digital-pink",
    "innovation-yellow",
    "slate",
  ];
  assert.deepEqual(
    families.map((family) => family.name),
    five,
  );
  assert.deepEqual([...namesForFamilies], five);
  assert.deepEqual([...namesForFields], ["dark", "light", "bright"]);
  const four = ["field", "hatch", "grid", "split"];
  assert.deepEqual(
    backgrounds.map((background) => background.name),
    four,
  );
  assert.deepEqual([...namesForBackgrounds], four);
  assert.deepEqual(
    looks.map((look) => look.name),
    ["lines", "focus"],
  );
  assert.deepEqual([...namesForLooks], ["lines", "focus"]);
});

test("the format is a portrait of 1080 by 1350 pixels", () => {
  assert.deepEqual(portrait, { width: 1080, height: 1350 });
});

test("every number of the scene is even, or 5", () => {
  const all = numbersOf({
    portrait,
    compact,
    desktop,
    templates,
    families,
    backgrounds,
    devicesForBackgrounds,
    looks,
    focusSteps,
    edgeMeasures,
  });
  assert.ok(all.length > 0);
  for (const value of all) {
    assert.ok(isEvenOrFive(value), `${String(value)} is neither even nor 5`);
  }
});

test("the stack has a step, the templates with places draw no step, and the rest take one page", () => {
  for (const template of templates) {
    const { x, y, lift } = template.step;
    const hasStep = x !== 0 || y !== 0 || lift !== 0;
    assert.equal(hasStep, template.name === "stack", template.name);
    if (template.places) {
      assert.ok(template.board, `${template.name} has places and no board`);
    }
  }
  // Each place shows a page of its own, but the pair shows one page twice.
  for (const template of templates) {
    const places = template.places?.length;
    assert.equal(
      pagesFor(template),
      template.name === "pair" && places ? places / 2 : places,
      template.name,
    );
  }
});

test("the wall takes the field and the split only, and every other template takes all four", () => {
  for (const template of templates) {
    assert.deepEqual(
      [...backgroundsFor(template)],
      template.name === "wall" ? ["field", "split"] : [...namesForBackgrounds],
      template.name,
    );
  }
});

test("every family gives a dark and a light field, and slate alone has no bright one", () => {
  for (const family of families) {
    assert.ok(family.steps.dark && family.steps.light, family.name);
    assert.equal(
      family.steps.bright === undefined,
      family.name === "slate",
      family.name,
    );
    assert.equal(family.brand === undefined, family.name === "slate");
    for (const steps of Object.values(family.steps)) {
      assert.deepEqual(
        Object.keys(steps).sort(),
        sceneParts.map((scenePart) => scenePart.part).sort(),
        family.name,
      );
    }
  }
});

test("a scene stands in one family: every color of it is a step of that family", () => {
  for (const family of families) {
    for (const field of namesForFields) {
      if (!family.steps[field]) {
        continue;
      }
      for (const { part } of sceneParts) {
        assert.ok(
          sceneVariable(family, field, part).startsWith(
            `--color-${family.name}-`,
          ),
        );
      }
    }
  }
});

test("every step of every family is a variable of the theme", () => {
  for (const family of families) {
    const sheet = family.name === "slate" ? slateSheet : stylesheets;
    for (const field of namesForFields) {
      if (!family.steps[field]) {
        continue;
      }
      for (const { part } of sceneParts) {
        const variable = sceneVariable(family, field, part);
        assert.ok(isDefined(variable, sheet), `${variable} is defined nowhere`);
      }
    }
  }
});

test("no template, family, background or look mentions a shadow, a glow or a gradient", () => {
  const text = JSON.stringify({
    templates,
    families,
    backgrounds,
    devicesForBackgrounds,
    looks,
  }).toLowerCase();
  for (const word of ["shadow", "glow", "gradient", "transparen", "opacity"]) {
    assert.ok(!text.includes(word), `the scene data mentions "${word}"`);
  }
});

test("only the focus look blurs, and its steps grow toward the edge", () => {
  assert.deepEqual(
    looks.map((look) => look.hasFocus),
    [false, true],
  );
  for (const step of focusSteps) {
    assert.ok(step.radius > 0);
    assert.ok(step.start < step.full && step.full <= 100);
  }
});

test("every measure names a variable or a utility of the package, never both", () => {
  const variables = [
    ...sceneMeasures.flatMap((measure) =>
      measure.variable === undefined ? [] : [measure.variable],
    ),
    cornerScaleVariable,
  ];
  for (const variable of variables) {
    assert.ok(
      isDefined(variable, stylesheets),
      `${variable} is defined by no stylesheet of the package`,
    );
  }
  for (const measure of sceneMeasures) {
    assert.ok(
      (measure.variable === undefined) !== (measure.utility === undefined),
      measure.part,
    );
  }
  const utilities = [
    ...sceneMeasures.flatMap((measure) =>
      measure.utility === undefined ? [] : [measure.utility],
    ),
    ...Object.values(devicesForBackgrounds.utilities).flat(),
  ];
  for (const utility of utilities) {
    assert.ok(
      stylesheets.includes(`@utility ${utility} {`),
      `the utility ${utility} is defined by no stylesheet of the package`,
    );
  }
});

test("each part and each measure of a scene is named once, in its order", () => {
  assert.deepEqual(
    sceneParts.map((scenePart) => scenePart.part),
    ["field", "band", "pattern", "shade", "guide", "point", "edge", "line"],
  );
  assert.deepEqual(
    sceneMeasures.map((measure) => measure.part),
    ["hairline", "line", "dash", "corner", "point"],
  );
});
