import { IllustrationDrawing } from "@pcx-agency/design-system/illustration/drawing";
import { phone } from "@pcx-agency/design-system/illustration/drawing/phone";

import { accents } from "./illustration-data";
import { Section } from "./section";

// Lines between the four cells: two columns, then one on a phone.
const borders = [
  "",
  "border-l max-phone:border-t max-phone:border-l-0",
  "border-t",
  "border-t border-l max-phone:border-l-0",
];

// The phone in each of the four brand colors, the simplest subject, so the color alone
// changes from one cell to the next.
export const IllustrationColor = function IllustrationColor() {
  return (
    <Section
      id="color"
      title="Color"
      text="Each illustration takes one brand color, and never a second one. Any of the four will do."
      isFlush>
      <div className="grid grid-cols-2 max-phone:grid-cols-1">
        {accents.map((accent, index) => (
          <figure
            key={accent.family}
            className={`flex flex-col items-center gap-3 border-line px-6 pt-8 pb-7 ${borders[index] ?? ""}`}>
            <IllustrationDrawing
              drawing={{ ...phone, accent: accent.family }}
              title={`A phone in ${accent.name}`}
            />
            <figcaption className="label">{accent.name}</figcaption>
          </figure>
        ))}
      </div>
    </Section>
  );
};
