import { MarkerPhrase } from "@pcx.agency/design-system/components/marker";

import { markerColorList } from "./marker-data";
import { inWords } from "./opening-facts";
import { Row } from "./row";
import { Section } from "./section";

// Every color, one row for each, as a line of the project tool: a project and the day it is
// due, with the day under the marker. The name of the color, what draws it and its code stand
// under the line.
export const MarkerColors = function MarkerColors() {
  return (
    <Section
      id="colors"
      title="Colors"
      text={`The four brand colors and Slate. Each color draws the line from its ink and the wash from its fill, at the strong strength. ${inWords(markerColorList.length)} colors in all.`}>
      <ul className="dash-between">
        {markerColorList.map((color) => (
          <Row
            key={color.key}
            width="full"
            name={color.name}
            description={color.note}
            code={`color="${color.key}"`}>
            <p className="text-lead text-ink">
              {color.project.name} is due on{" "}
              <MarkerPhrase
                color={color.key}
                marked={color.project.due}
                after="."
              />
            </p>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
