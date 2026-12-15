import { color } from "@pcx.agency/design-system/color";
import { underline } from "@pcx.agency/design-system/devices";
import { layout } from "@pcx.agency/design-system/layout";

import { ChipFact, chipValue } from "./chip-fact";
import { CopyButton } from "./copy-button";
import { Highlight } from "./opening";
import { Section } from "./section";

// The weight of the underline, as the layout tokens name it.
const weight = layout.lines.find((line) => line.key === underline.weight);
const pink = color.brands.find((brand) => brand.key === "digital-pink");

const facts = [
  { term: "Style", detail: "Dashes" },
  {
    term: "Weight",
    detail: `${weight?.name ?? ""}, ${weight?.pixels ?? 0} pixels`,
  },
  { term: "Color", detail: pink?.name ?? "" },
  { term: "Place", detail: "Close to the words" },
];

// The underline of emphasis under two words of a sentence, set large, beside what it is made
// of. The sentence is the lead of the Color page, where the underline first stood.
export const DevicesUnderline = function DevicesUnderline() {
  return (
    <Section
      id="underline"
      title="Underline"
      text="The underline marks a few words of emphasis inside a sentence, in thin dashes that keep the rhythm of the guides.">
      <div className="grid grid-cols-[minmax(0,6fr)_minmax(0,4fr)] items-center gap-x-12 gap-y-8 max-laptop:grid-cols-1">
        <p className="text-title text-pretty text-ink">
          Four brand colors with <Highlight>fixed codes</Highlight>, Slate for
          the neutrals, and a scale of shades for each.
        </p>
        <dl className="dash-between">
          {facts.map((fact) => (
            <ChipFact key={fact.term} term={fact.term}>
              <dd className={chipValue}>{fact.detail}</dd>
            </ChipFact>
          ))}
          <ChipFact term="Class">
            <dd className={chipValue}>
              <CopyButton code={underline.utility} />
            </dd>
          </ChipFact>
        </dl>
      </div>
    </Section>
  );
};
