"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import { useState } from "react";

import { buttonColors, buttonLooks } from "./button-data";
import type { ButtonLook } from "./button-data";
import { ColorRows } from "./color-rows";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";

// Below the wide width a row is tight, so its buttons take the small size.
const tight = "max-wide:h-8 max-wide:gap-1.5 max-wide:px-3 max-wide:text-small";

type Choice = { color: PartColor["key"]; look: ButtonLook["key"] };

// Every color in every look, one row for each color. The buttons are real, so they answer the
// pointer and the keyboard. The one that is pointed at, or that the keyboard is on, is read
// out beside the rows.
export const ButtonColors = function ButtonColors() {
  const [choice, setChoice] = useState<Choice>({
    color: "electric-blue",
    look: "default",
  });
  const color =
    buttonColors.find((entry) => entry.key === choice.color) ?? buttonColors[0];
  const look =
    buttonLooks.find((entry) => entry.key === choice.look) ?? buttonLooks[0];

  if (color === undefined || look === undefined) {
    return null;
  }

  return (
    <ColorRows
      id="colors"
      title="Colors"
      text={`${inWords(buttonColors.length)} colors, each in ${inWords(buttonLooks.length).toLowerCase()} looks. Point at a button to read its color and its look.`}
      colors={buttonColors}
      looks={5}
      readouts={[
        {
          name: color.nameInFull,
          code: `color="${color.key}"`,
          note: color.note,
        },
        {
          name: look.name,
          code: `variant="${look.key}"`,
          note: look.description,
        },
      ]}>
      {(entry) =>
        buttonLooks.map((option) => {
          const choose = function choose() {
            setChoice({ color: entry.key, look: option.key });
          };
          return (
            <Button
              key={option.key}
              color={entry.key}
              variant={option.key}
              className={tight}
              onPointerEnter={choose}
              onFocus={choose}
              onClick={choose}>
              {option.name}
            </Button>
          );
        })
      }
    </ColorRows>
  );
};
