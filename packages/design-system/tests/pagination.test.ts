import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";

import { layout } from "../generated/layout.ts";
import { contrastRatio, mixOnto } from "../source/color-math.ts";
import { menuMeasures } from "../source/components/menu-measures.ts";
import { paginationMeasures as measures } from "../source/components/pagination-measures.ts";
import { stateForPaginationLink } from "../source/components/pagination-state.ts";
import { themeDocument, themes } from "../source/outputs.ts";
import { strengths } from "../source/strengths.ts";
import { resolveColor } from "../source/tokens.ts";

import { baseOf } from "./source-classes.ts";

// The classes of the pagination, read from the source: a test can't run the component itself.
const read = function read(name: string) {
  return readFileSync(
    new URL(`../source/components/${name}`, import.meta.url),
    "utf8",
  );
};
const source = read("pagination.tsx");
const button = read("button.tsx");

// The classes of a named constant in the source, joined from its strings.
const classesOf = function classesOf(name: string) {
  const [, text = ""] =
    new RegExp(`const ${name} =([^;]*);`).exec(source) ?? [];
  return [...text.matchAll(/"([^"]*)"/g)]
    .flatMap(([, part = ""]) => part.split(" "))
    .filter(Boolean);
};

// The source of one exported part, up to the next one.
const partSource = function partSource(name: string) {
  const start = source.indexOf(`export const ${name} =`);
  assert.notEqual(start, -1, name);
  const next = source.indexOf("\nexport const ", start + 1);
  return source.slice(start, next === -1 ? undefined : next);
};

// The pixels a class of the unit of space draws, such as 10 units for `size-10`.
const pixelsOf = function pixelsOf(classes: string[], prefix: string) {
  const escaped = prefix.replaceAll("[", "\\[").replaceAll("]", "\\]");
  const found = classes.find((name) =>
    new RegExp(`^${escaped}-[\\d.]+$`).test(name),
  );
  assert.ok(found, `a class ${prefix}- in ${classes.join(" ")}`);
  return Number(found.slice(prefix.length + 1)) * measures.unit;
};

test("a page number is the icon size of the button: 40 by 40, the ghost look in the ink", () => {
  const link = partSource("PaginationLink");
  assert.match(link, /size: "icon"/);
  assert.match(link, /variant: isActive \? "default" : "ghost"/);
  assert.match(link, /color: isActive \? "electric-blue" : "ink"/);
  assert.match(
    button,
    new RegExp(`"icon": "size-${measures.link / measures.unit} `),
  );
  const text = classesOf("classesForPaginationLink");
  assert.ok(text.includes("tabular-nums"));
  assert.ok(text.includes("text-body"));
});

test("a link with an href, or with an element to render, is a link", () => {
  assert.deepEqual(
    stateForPaginationLink({ href: "/projects?page=2", isActive: false }),
    {
      isDisabled: false,
      tag: "a",
      ariaCurrent: undefined,
      ariaDisabled: undefined,
      role: undefined,
    },
  );
  const routed = stateForPaginationLink({
    render: { type: "a" },
    isActive: false,
  });
  assert.equal(routed.tag, "a");
  assert.equal(routed.isDisabled, false);
  assert.equal(routed.role, undefined);
});

test("the current page is marked as the current page, and only it", () => {
  const current = stateForPaginationLink({ href: "/projects", isActive: true });
  assert.equal(current.ariaCurrent, "page");
  assert.equal(current.isDisabled, false);
  assert.equal(
    stateForPaginationLink({ href: "/projects", isActive: false }).ariaCurrent,
    undefined,
  );
});

test("a link with neither is disabled: a span a screen reader names as an unavailable link", () => {
  assert.deepEqual(stateForPaginationLink({ isActive: false }), {
    isDisabled: true,
    tag: "span",
    ariaCurrent: undefined,
    ariaDisabled: "true",
    role: "link",
  });
  // An empty address is still an address, so it is a link.
  assert.equal(stateForPaginationLink({ href: "", isActive: false }).tag, "a");
});

test("the link reads its decision from the state, and a disabled link has no tab stop", () => {
  const link = partSource("PaginationLink");
  assert.match(link, /stateForPaginationLink\(\{ href, render, isActive \}\)/);
  assert.match(link, /defaultTagName: state\.tag/);
  assert.match(link, /"role": state\.role/);
  assert.match(link, /"aria-disabled": state\.ariaDisabled/);
  assert.match(link, /"aria-current": state\.ariaCurrent/);
  assert.match(link, /disabled: state\.isDisabled/);
  assert.doesNotMatch(link, /tabIndex/);
  // The button draws the half opacity and the missing press of anything marked disabled.
  assert.ok(baseOf(button).includes("data-disabled:pointer-events-none"));
  assert.ok(baseOf(button).includes("data-disabled:opacity-50"));
});

test("a disabled previous and next keep their name below the phone width, where the word hides", () => {
  for (const name of ["PaginationPrevious", "PaginationNext"]) {
    assert.match(partSource(name), /aria-label=\{label\}/, name);
  }
  assert.ok(classesOf("classesForText").includes("max-phone:hidden"));
  // The role takes the name: a span without it would drop the label.
  assert.equal(stateForPaginationLink({ isActive: false }).role, "link");
});

test("the unit and the time are the menu's", () => {
  assert.equal(measures.unit, menuMeasures.unit);
  assert.equal(measures.motion, menuMeasures.motion);
});

test("previous and next show the word from the phone width up, and are named by an aria-label", () => {
  assert.ok(classesOf("classesForText").includes("max-phone:hidden"));
  for (const name of ["PaginationPrevious", "PaginationNext"]) {
    const code = partSource(name);
    assert.match(code, /aria-label=\{label\}/, name);
    assert.match(code, /classesForText/, name);
  }
  assert.match(partSource("PaginationPrevious"), /label = "Previous page"/);
  assert.match(partSource("PaginationNext"), /label = "Next page"/);
  assert.match(partSource("PaginationPrevious"), /rotate-180/);
});

test("the measures hold the word: its gap, and the room beside the chevron and away from it", () => {
  const word = classesOf("classesForWord");
  assert.equal(pixelsOf(word, "phone:gap"), measures.word.gap);
  assert.ok(word.includes("phone:w-auto"));
  const previous = classesOf("classesForPrevious");
  assert.equal(pixelsOf(previous, "phone:pl"), measures.word.beside);
  assert.equal(pixelsOf(previous, "phone:pr"), measures.word.away);
  const next = classesOf("classesForNext");
  assert.equal(pixelsOf(next, "phone:pr"), measures.word.beside);
  assert.equal(pixelsOf(next, "phone:pl"), measures.word.away);
  // One unit less beside the mark, as in the button.
  assert.equal(measures.word.away - measures.word.beside, measures.unit);
  assert.ok(
    button.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.icon.chevron / measures.unit}`,
    ),
  );
});

test("the measures hold the list and the ellipsis", () => {
  const ellipsis = classesOf("classesForEllipsis");
  assert.equal(pixelsOf(ellipsis, "size"), measures.link);
  assert.ok(
    ellipsis.includes(
      `[&_svg:not([class*='size-'])]:size-${measures.icon.dots / measures.unit}`,
    ),
  );
  assert.ok(ellipsis.includes("text-muted-ink"));
  const content = partSource("PaginationContent");
  assert.match(content, new RegExp(`gap-${measures.gap / measures.unit}"`));
  assert.match(content, /flex-wrap/);
  assert.match(partSource("PaginationEllipsis"), /label = "More pages"/);
  assert.match(partSource("PaginationEllipsis"), /className="sr-only"/);
});

test("the links take the look of the button, and the button takes a link only through its classes", () => {
  assert.match(source, /import \{ buttonVariants \} from "\.\/button\.tsx";/);
  assert.doesNotMatch(source, /<Button\b/);
  for (const name of [
    "outline-focus",
    "focus-visible:outline-(length:--line-strong)",
    "pointer-coarse:after:min-h-11",
    "pointer-coarse:after:min-w-11",
  ]) {
    assert.ok(baseOf(button).includes(name), name);
  }
  assert.equal(measures.touch, 44);
  assert.equal(measures.motion, 140);
  assert.ok(button.includes(layout.durations.motion.utility));
  assert.equal(measures.motion, layout.durations.motion.milliseconds);
});

test("the pagination is a named nav, and no piece has a size prop", () => {
  const nav = partSource("Pagination");
  assert.match(nav, /label = "Pagination"/);
  assert.match(nav, /<nav[\s\S]*aria-label=\{label\}/);
  assert.match(partSource("PaginationContent"), /<ul\b/);
  assert.match(partSource("PaginationItem"), /<li\b/);
  assert.doesNotMatch(source, /\bsize\?:/);
});

test("every piece carries its slot, and the measures count the exported parts", () => {
  for (const slot of [
    "pagination",
    "pagination-content",
    "pagination-item",
    "pagination-link",
    "pagination-ellipsis",
  ]) {
    assert.ok(source.includes(`"${slot}"`), slot);
  }
  assert.equal((source.match(/^export const /gm) ?? []).length, measures.parts);
});

test("the letters reach AA at rest, under the pointer and on the current page, in each theme", () => {
  assert.ok(themes.length > 0);
  for (const theme of themes) {
    const document = themeDocument(theme);
    const role = (name: string) => resolveColor(document, `role.${name}`).hex;
    const ground = role("ground");
    const ink = role("ink");
    assert.ok(contrastRatio(ink, ground) >= 4.5, `${theme} number`);
    // The wash of the ink under the pointer is 10 percent.
    assert.ok(
      contrastRatio(ink, mixOnto(ink, ground, strengths.quiet.percent / 100)) >=
        4.5,
      `${theme} number under the pointer`,
    );
    assert.ok(
      contrastRatio(role("muted-ink"), ground) >= 4.5,
      `${theme} ellipsis`,
    );
    for (const fill of ["electric-blue-fill", "electric-blue-fill-strong"]) {
      assert.ok(
        contrastRatio(role("electric-blue-fill-ink"), role(fill)) >= 4.5,
        `${theme} current page on ${fill}`,
      );
    }
  }
});
