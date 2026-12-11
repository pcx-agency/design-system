import { IllustrationDrawing } from "@pcx-agency/design-system/illustration/drawing";

import { ChipFact, chipValue } from "./chip-fact";
import { platformFacts } from "./illustration-data";
import { Section } from "./section";

// The platform alone, in Deep Tech Purple, beside its measures. The platform is part of every
// drawing of the package, so a drawing with no subject draws the platform alone.
export const IllustrationPlatform = function IllustrationPlatform() {
  return (
    <Section
      id="platform"
      title="Platform"
      text="Every subject stands on the same platform, so the illustrations read as one family."
      isFlush>
      <div className="grid grow grid-cols-[3fr_2fr] max-wide:grid-cols-1">
        <div className="flex items-center justify-center px-frame-padding py-10">
          <IllustrationDrawing
            drawing={{ accent: "deep-tech-purple", subject: [] }}
            title="The platform alone, in Deep Tech Purple"
          />
        </div>
        <dl className="flex flex-col justify-center border-l border-line dash-between px-frame-padding py-10 max-wide:border-t max-wide:border-l-0">
          {platformFacts.map((fact) => (
            <ChipFact key={fact.term} term={fact.term}>
              <dd className={chipValue}>{fact.detail}</dd>
            </ChipFact>
          ))}
        </dl>
      </div>
    </Section>
  );
};
