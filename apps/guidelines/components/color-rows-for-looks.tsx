"use client";

import { Fragment, useState } from "react";
import type { ReactNode } from "react";

import { ColorRows } from "./color-rows";
import { inWords } from "./opening-facts";
import type { PartColor } from "./part-colors";

// Below the wide width a row is tight, so its parts take the small size of the button.
export const tightInRow =
  "max-wide:h-8 max-wide:gap-1.5 max-wide:px-3 max-wide:text-small";

type EntryForLook = { key: string; name: string; description: string };

type ColorRowsForLooksProps<Look extends EntryForLook> = {
  // The part as the page names it, for the sentence that tells what to point at.
  partName: string;
  colors: readonly PartColor[];
  looks: readonly Look[];
  // The look the read-out starts on.
  startLook: Look["key"];
  // The section: Colors on most pages, and Looks on the Toggle page.
  id: string;
  title: string;
  // The sentence under the title, where the part says more than its colors and its looks.
  text?: string;
  // How many parts stand for each look: two for a part shown in two states, such as a toggle
  // not pressed and pressed.
  partsForLook?: 1 | 2;
  // The state the read-out starts on, for a part shown in states. The read-out names the state
  // after the look.
  startState?: string;
  // How many lines the longest note of the page takes beside the rows.
  noteLines?: 3 | 4;
  // The part in one color and one look. It calls `choose` where the pointer or the keyboard
  // comes to it, or where it is pressed, so the head reads out that color and that look. A
  // part shown in states calls `chooseInState` with its state instead.
  children: (
    color: PartColor,
    look: Look,
    choose: () => void,
    chooseInState: (state: string) => void,
  ) => ReactNode;
};

// The colors of a part with looks, such as the button, the badge and the toggle: one row for
// each color, one part for each look in it, or two for a part shown in two states, and a head
// that reads out the color and the look that is pointed at. The parts of a row are two to five,
// as many as the row has room for.
export const ColorRowsForLooks = function ColorRowsForLooks<
  Look extends EntryForLook,
>({
  partName,
  colors,
  looks,
  startLook,
  id,
  title,
  text,
  partsForLook = 1,
  startState,
  noteLines,
  children,
}: ColorRowsForLooksProps<Look>) {
  const [choice, setChoice] = useState<{
    color: PartColor["key"];
    look: Look["key"];
    state?: string;
  }>({ color: "electric-blue", look: startLook, state: startState });
  const color = colors.find((entry) => entry.key === choice.color) ?? colors[0];
  const look = looks.find((entry) => entry.key === choice.look) ?? looks[0];
  const columns = ([2, 3, 4, 5] as const).find(
    (count) => count === looks.length * partsForLook,
  );

  if (color === undefined || look === undefined || columns === undefined) {
    return null;
  }

  return (
    <ColorRows
      id={id}
      title={title}
      text={
        text ??
        `${inWords(colors.length)} colors, each in ${inWords(looks.length).toLowerCase()} looks. Point at a ${partName}, or press it, to read its color and its look.`
      }
      colors={colors}
      looks={columns}
      noteLines={noteLines}
      readouts={[
        {
          name: color.name,
          code: `color="${color.key}"`,
          note: color.note,
        },
        {
          name:
            choice.state === undefined
              ? look.name
              : `${look.name}, ${choice.state}`,
          code: `variant="${look.key}"`,
          note: look.description,
        },
      ]}>
      {(entry) =>
        looks.map((option) => (
          <Fragment key={option.key}>
            {children(
              entry,
              option,
              () => {
                setChoice({ color: entry.key, look: option.key });
              },
              (state) => {
                setChoice({ color: entry.key, look: option.key, state });
              },
            )}
          </Fragment>
        ))
      }
    </ColorRows>
  );
};
