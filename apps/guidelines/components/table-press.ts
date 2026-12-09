import type { MouseEvent } from "react";

// What a control of a row is: a press on one of these belongs to the control, not to the row.
const controls = "a, button, input, label, [role=checkbox], [role=menuitem]";

// Whether a press on a row is a press on the row itself, which then repeats what its check box
// does. A press on a control of the row belongs to that control, and a press in a menu the row
// opened reaches the row through React, though the menu stands outside the row in the page.
export const isPressOnRow = function isPressOnRow(
  event: MouseEvent<HTMLElement>,
): boolean {
  const { target } = event;
  return (
    target instanceof Element &&
    event.currentTarget.contains(target) &&
    target.closest(controls) === null
  );
};

// The keys of a list with one key added or taken away, in the order of the list.
export const keysWith = function keysWith(
  all: readonly string[],
  keys: readonly string[],
  key: string,
  isOn: boolean,
): string[] {
  return all.filter((name) => (name === key ? isOn : keys.includes(name)));
};
