import { Button } from "@pcx-agency/design-system/components/button";
import {
  Hint,
  HintContent,
  HintProvider,
  HintTrigger,
} from "@pcx-agency/design-system/components/hint";
import { IconCheck } from "@pcx-agency/design-system/components/icons";

import { hintSides, hintWords } from "./hint-data";
import { inWords } from "./opening-facts";
import { Row } from "./row";
import { Section } from "./section";

// The four sides, each on a button with only an icon, as a hint is for. A hint that has no
// room on its side opens on the other one.
export const HintSides = function HintSides() {
  return (
    <Section
      id="sides"
      title="Sides"
      text={`The hint stands on any of ${inWords(hintSides.length).toLowerCase()} sides of its trigger. With no room on its side, it opens on the other one.`}>
      <HintProvider>
        <ul className="dash-between">
          {hintSides.map((side) => (
            <Row
              key={side.key}
              width="small"
              name={side.name}
              description={side.description}
              code={`side="${side.key}"`}>
              <Hint>
                <HintTrigger
                  render={
                    <Button
                      variant="outline"
                      color="ink"
                      size="icon"
                      aria-label={hintWords.label}
                    />
                  }>
                  <IconCheck />
                </HintTrigger>
                <HintContent side={side.key}>{hintWords.label}</HintContent>
              </Hint>
            </Row>
          ))}
        </ul>
      </HintProvider>
    </Section>
  );
};
