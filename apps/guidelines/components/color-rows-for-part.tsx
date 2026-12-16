import type { ReactNode } from "react";

import { CopyButton } from "./copy-button";
import { inWords } from "./opening-facts";
import { partColors } from "./part-colors";
import type { PartColor } from "./part-colors";
import { Section } from "./section";

type PropsForColorRowsForPart = {
  // What the page says about the colors, after their count.
  text: string;
  // The part in the color of one row.
  children: (color: PartColor) => ReactNode;
};

// The colors of a part that has one look, such as the check box, the switch, the slider and the
// chart: one row for each color, in three columns: the name, the part and the code that sets the
// color. The name and the code keep fixed widths, so every part starts and ends on one line.
export const ColorRowsForPart = function ColorRowsForPart({
  text,
  children,
}: PropsForColorRowsForPart) {
  return (
    <Section
      id="colors"
      title="Colors"
      text={`${inWords(partColors.length)} colors, the same as the button. ${text}`}
      isFlush>
      <ul className="flex grow flex-col" aria-label="Colors">
        {partColors.map((entry) => (
          <li
            key={entry.key}
            className={`grid grow grid-cols-[136px_minmax(0,1fr)_14rem] items-center gap-x-6 gap-y-3 border-line px-frame-padding py-4 not-first:border-t max-narrow:grid-cols-1 max-narrow:gap-y-5 max-narrow:py-5 ${entry.field ?? ""}`}>
            <p
              className={`text-small font-semi-bold ${entry.onField ?? "text-ink"}`}>
              {entry.name}
            </p>
            {children(entry)}
            <div
              className={`flex justify-end max-narrow:-ml-2 max-narrow:justify-start ${entry.onField ?? ""}`}>
              <CopyButton code={`color="${entry.key}"`} align="right" />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
