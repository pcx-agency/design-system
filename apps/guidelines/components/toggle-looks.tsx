"use client";

import { Toggle } from "@pcx-agency/design-system/components/toggle";
import { useState } from "react";

import { ColorRows } from "./color-rows";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";
import { toggleColors, toggleLooks } from "./toggle-data";
import type { ToggleLook } from "./toggle-data";

// Below the wide width a row is tight, so its toggles take the small size.
const tight = "max-wide:h-8 max-wide:gap-1.5 max-wide:px-3 max-wide:text-small";

type Choice = {
  color: PartColor["key"];
  look: ToggleLook["key"];
  isPressed: boolean;
};

const stateKey = function stateKey(
  color: string,
  look: string,
  isPressed: boolean,
) {
  return `${color}-${look}-${isPressed ? "on" : "off"}`;
};

// Every color in every look, not pressed and pressed, one row for each color. The toggles
// are real: each one turns on and off. The one that is pointed at, or that the keyboard is
// on, is read out beside the rows.
export const ToggleLooks = function ToggleLooks() {
  const [choice, setChoice] = useState<Choice>({
    color: "electric-blue",
    look: "ghost",
    isPressed: true,
  });
  // A toggle starts pressed in its second column, so the pressed look shows at once.
  const [pressed, setPressed] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      toggleColors.flatMap((entry) =>
        toggleLooks.map((look) => [stateKey(entry.key, look.key, true), true]),
      ),
    ),
  );
  const color =
    toggleColors.find((entry) => entry.key === choice.color) ?? toggleColors[0];
  const look =
    toggleLooks.find((entry) => entry.key === choice.look) ?? toggleLooks[0];

  if (color === undefined || look === undefined) {
    return null;
  }

  return (
    <ColorRows
      id="looks"
      title="Looks"
      text={`${inWords(toggleColors.length)} colors, each in ${inWords(toggleLooks.length).toLowerCase()} looks, pressed and not. Point at a toggle to read its color and its look. Press one to turn it on or off.`}
      colors={toggleColors}
      looks={4}
      noteLines={4}
      readouts={[
        {
          name: color.nameInFull,
          code: `color="${color.key}"`,
          note:
            color.key === "ink"
              ? "Pressed, a field of the ink with letters in the ground. This is the pressed look of the theme switch."
              : color.note,
        },
        {
          name: `${look.name}, ${choice.isPressed ? "pressed" : "not pressed"}`,
          code: `variant="${look.key}"`,
          note: look.description,
        },
      ]}>
      {(entry) =>
        toggleLooks.flatMap((option) =>
          [false, true].map((isPressed) => {
            const key = stateKey(entry.key, option.key, isPressed);
            const choose = function choose() {
              setChoice({
                color: entry.key,
                look: option.key,
                isPressed: pressed[key] ?? false,
              });
            };
            const change = function change(next: boolean) {
              setPressed({ ...pressed, [key]: next });
              setChoice({
                color: entry.key,
                look: option.key,
                isPressed: next,
              });
            };
            return (
              <Toggle
                key={key}
                color={entry.key}
                variant={option.key}
                className={tight}
                pressed={pressed[key] ?? false}
                onPressedChange={change}
                onPointerEnter={choose}
                onFocus={choose}>
                {option.name}
              </Toggle>
            );
          }),
        )
      }
    </ColorRows>
  );
};
