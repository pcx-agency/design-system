"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";

import { ColorRows } from "./color-rows";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";

type EntryForLook = { key: string; name: string; description: string };

type ColorRowsForLooksProps<Look extends EntryForLook> = {
  // The part as the page names it, for the sentence that tells what to point at.
  partName: string;
  colors: readonly PartColor[];
  looks: readonly Look[];
  // The look the read-out starts on.
  startLook: Look["key"];
  // The part in one color and one look. It calls `choose` where the pointer or the keyboard
  // comes to it, or where it is pressed, so the head reads out that color and that look.
  children: (color: PartColor, look: Look, choose: () => void) => ReactNode;
};

// The colors of a part with looks, such as the button and the badge: one row for each color, one
// part for each look in it, and a head that reads out the color and the look that is pointed at.
// The looks are two to five, as many as the row has room for.
export const ColorRowsForLooks = function ColorRowsForLooks<
  Look extends EntryForLook,
>({
  partName,
  colors,
  looks,
  startLook,
  children,
}: ColorRowsForLooksProps<Look>) {
  const [choice, setChoice] = useState<{
    color: PartColor["key"];
    look: Look["key"];
  }>({ color: "electric-blue", look: startLook });
  const color = colors.find((entry) => entry.key === choice.color) ?? colors[0];
  const look = looks.find((entry) => entry.key === choice.look) ?? looks[0];
  const columns = ([2, 3, 4, 5] as const).find(
    (count) => count === looks.length,
  );

  if (color === undefined || look === undefined || columns === undefined) {
    return null;
  }

  return (
    <ColorRows
      id="colors"
      title="Colors"
      text={`${inWords(colors.length)} colors, each in ${inWords(looks.length).toLowerCase()} looks. Point at a ${partName} to read its color and its look.`}
      colors={colors}
      looks={columns}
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
        looks.map((option) => (
          <Fragment key={option.key}>
            {children(entry, option, () => {
              setChoice({ color: entry.key, look: option.key });
            })}
          </Fragment>
        ))
      }
    </ColorRows>
  );
};
