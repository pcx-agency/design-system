"use client";

import { Badge } from "@pcx-agency/design-system/components/badge";
import { useState } from "react";

import { badgeColors, badgeLooks } from "./badge-data";
import type { BadgeColor, BadgeLook } from "./badge-data";
import { ColorRows } from "./color-rows";
import { inWords } from "./opening-facts";

type Choice = { color: BadgeColor["key"]; look: BadgeLook["key"] };

// Every color in every look, one row for each color. The badges are real, so they answer the
// pointer and the keyboard. The one that is pointed at, or that the keyboard is on, is read
// out beside the rows. Each one is a button here, only to be reached by the keyboard.
export const BadgeColors = function BadgeColors() {
  const [choice, setChoice] = useState<Choice>({
    color: "electric-blue",
    look: "soft",
  });
  const color =
    badgeColors.find((entry) => entry.key === choice.color) ?? badgeColors[0];
  const look =
    badgeLooks.find((entry) => entry.key === choice.look) ?? badgeLooks[0];

  if (color === undefined || look === undefined) {
    return null;
  }

  return (
    <ColorRows
      id="colors"
      title="Colors"
      text={`${inWords(badgeColors.length)} colors, each in ${inWords(badgeLooks.length).toLowerCase()} looks. Point at a badge to read its color and its look.`}
      colors={badgeColors}
      looks={3}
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
        badgeLooks.map((option) => {
          const choose = function choose() {
            setChoice({ color: entry.key, look: option.key });
          };
          return (
            <Badge
              key={option.key}
              color={entry.key}
              variant={option.key}
              point
              render={<button type="button" />}
              onPointerEnter={choose}
              onFocus={choose}
              onClick={choose}>
              {option.name}
            </Badge>
          );
        })
      }
    </ColorRows>
  );
};
