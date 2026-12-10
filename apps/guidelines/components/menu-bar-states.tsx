"use client";

import { focusHeld } from "./focus-held";
import { barStates, boxes } from "./menu-bar-data";
import type { BarState } from "./menu-bar-data";
import { editMenu, fileMenu, helpMenu } from "./menu-bar-rows";
import { MenuBarShown } from "./menu-bar-shown";
import type { BarMenu } from "./menu-bar-shown";
import { StatesSection } from "./states-section";

// The wash under the pointer, held on so the row shows it without one.
const triggerWash = "bg-ink/quiet";

// The menus of one row of the section: the first trigger is held in the state of the row, and
// the disabled row turns off the Edit menu, so the other two still stand beside it.
const menusFor = function menusFor(state: BarState["key"]): BarMenu[] {
  const file = fileMenu();
  const edit = editMenu();
  const help = helpMenu();
  if (state === "hover") {
    return [{ ...file, look: triggerWash }, edit, help];
  }
  if (state === "focus") {
    return [{ ...file, look: focusHeld }, edit, help];
  }
  if (state === "disabled") {
    return [file, { ...edit, isDisabled: true }, help];
  }
  return [file, edit, help];
};

// The states of a trigger: at rest, under the pointer, with its menu open, from the keyboard and
// turned off. The rest row is a real bar, so press its triggers. The others are pictures of a
// trigger in its look, and the open menu stands under its trigger as it does on the Menu page.
export const MenuBarStates = function MenuBarStates() {
  return (
    <StatesSection
      text="What a trigger of the bar shows as a person uses it. Press a word of the first bar to open its menu."
      width="panel"
      states={barStates}
      live="rest">
      {(state) => (
        <MenuBarShown
          label="Project"
          held={state.key === "open" ? "File" : undefined}
          box={state.key === "open" ? boxes.file : boxes.bar}
          menus={menusFor(state.key)}
        />
      )}
    </StatesSection>
  );
};
