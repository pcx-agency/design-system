import assert from "node:assert/strict";
import { test } from "node:test";

import { classNames } from "../source/class-names.ts";

test("a later class wins over an earlier one that sets the same thing", () => {
  assert.equal(classNames("px-4", "px-2"), "px-2");
  assert.equal(classNames("bg-action", "bg-well"), "bg-well");
});

test("a text style stays when a text color follows it", () => {
  assert.equal(
    classNames("text-small", "text-muted-ink"),
    "text-small text-muted-ink",
  );
  assert.equal(classNames("text-body", "text-small"), "text-small");
});

test("the corners and the frame measures of the design system are known", () => {
  assert.equal(classNames("rounded-lg", "rounded-control"), "rounded-control");
  assert.equal(classNames("rounded-control", "rounded-pill"), "rounded-pill");
  assert.equal(classNames("px-2", "px-frame-padding"), "px-frame-padding");
});

test("a weight of the design system replaces the one before it", () => {
  assert.equal(classNames("font-semi-bold", "font-medium"), "font-medium");
  assert.equal(
    classNames("font-mono", "font-semi-bold"),
    "font-mono font-semi-bold",
  );
});

test("a color from a variable is a color, and a class from outside replaces it", () => {
  assert.equal(
    classNames("bg-(color:--button-fill)", "bg-light-ink"),
    "bg-light-ink",
  );
  assert.equal(
    classNames("text-body", "text-(color:--button-ink)"),
    "text-body text-(color:--button-ink)",
  );
  assert.equal(
    classNames("border border-transparent", "border-ring"),
    "border border-ring",
  );
  assert.equal(
    classNames(
      "[--button-ink:var(--role-ink)]",
      "[--button-ink:var(--role-light-ink)]",
    ),
    "[--button-ink:var(--role-light-ink)]",
  );
});
