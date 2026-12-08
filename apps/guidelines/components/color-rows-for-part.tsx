"use client";

import { useState } from "react";
import type { ReactNode } from "react";

import { ColorRows } from "./color-rows";
import type { PartColor } from "./part-colors";

type ColorRowsForPartProps = {
  text: string;
  colors: readonly PartColor[];
  // The part in the color of one row. It calls `choose` where the pointer or the keyboard comes
  // to it, so the head reads out that color.
  children: (color: PartColor, choose: () => void) => ReactNode;
};

// The colors of a part whose specimens are small, such as the check box, the switch and the
// radio group: one row for each color, and a head that reads out the color that is pointed at
// or that the keyboard is on. The pages of those three parts use it.
export const ColorRowsForPart = function ColorRowsForPart({
  text,
  colors,
  children,
}: ColorRowsForPartProps) {
  const [chosen, setChosen] = useState<PartColor["key"]>("electric-blue");
  const entry =
    colors.find((candidate) => candidate.key === chosen) ?? colors[0];

  if (entry === undefined) {
    return null;
  }

  return (
    <ColorRows
      id="colors"
      title="Colors"
      text={text}
      colors={colors}
      readouts={[
        {
          name: entry.nameInFull,
          code: `color="${entry.key}"`,
          note: entry.note,
        },
      ]}>
      {(candidate) =>
        children(candidate, () => {
          setChosen(candidate.key);
        })
      }
    </ColorRows>
  );
};
