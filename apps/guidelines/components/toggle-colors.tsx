"use client";

import { Toggle } from "@pcx-agency/design-system/components/toggle";
import { useState } from "react";

import { ColorRowsForLooks, tightInRow } from "./color-rows-for-looks";
import { inWords } from "./opening-facts";
import { toggleColors, toggleLooks } from "./toggle-data";

const stateKey = function stateKey(
  color: string,
  look: string,
  isPressed: boolean,
) {
  return `${color}-${look}-${isPressed ? "on" : "off"}`;
};

// The state of a toggle, as the read-out names it after its look.
const stateName = function stateName(isPressed: boolean) {
  return isPressed ? "pressed" : "not pressed";
};

// Every color in every look, not pressed and pressed, one row for each color, in the grid of
// the colors of the button. The toggles are real: each one turns on and off. The one that is
// pointed at, or that the keyboard is on, is read out beside the rows, with its state.
export const ToggleColors = function ToggleColors() {
  // A toggle starts pressed in its second column, so the pressed look shows at once.
  const [pressed, setPressed] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      toggleColors.flatMap((entry) =>
        toggleLooks.map((look) => [stateKey(entry.key, look.key, true), true]),
      ),
    ),
  );

  return (
    <ColorRowsForLooks
      id="colors"
      title="Colors"
      text={`${inWords(toggleColors.length)} colors, each in ${inWords(toggleLooks.length).toLowerCase()} looks, pressed and not. Point at a toggle to read its color and its look. Press one to turn it on or off.`}
      partName="toggle"
      colors={toggleColors}
      looks={toggleLooks}
      startLook="ghost"
      startState={stateName(true)}
      partsForLook={2}
      noteLines={4}>
      {(entry, option, _choose, chooseInState) =>
        [false, true].map((isPressed) => {
          const key = stateKey(entry.key, option.key, isPressed);
          const choose = function choose() {
            chooseInState(stateName(pressed[key] ?? false));
          };
          const change = function change(next: boolean) {
            setPressed({ ...pressed, [key]: next });
            chooseInState(stateName(next));
          };
          return (
            <Toggle
              key={key}
              color={entry.key}
              variant={option.key}
              className={tightInRow}
              pressed={pressed[key] ?? false}
              onPressedChange={change}
              onPointerEnter={choose}
              onFocus={choose}>
              {option.name}
            </Toggle>
          );
        })
      }
    </ColorRowsForLooks>
  );
};
