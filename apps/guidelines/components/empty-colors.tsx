import { Button } from "@pcx.agency/design-system/components/button";
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyMedia,
  EmptyTitle,
} from "@pcx.agency/design-system/components/empty";
import {
  IconCalendar,
  IconGlobe,
  IconSignError,
} from "@pcx.agency/design-system/components/icons";
import type { ReactNode } from "react";

import { emptyColors } from "./empty-data";
import type { EmptyColor } from "./empty-data";
import { Row } from "./row";
import { Section } from "./section";

// The icon of each place. A place that failed to load takes the sign of the error alone, as the
// tile of an Alert or a Toast draws it: the tile is its shape, so a circle in it would be a shape
// inside a shape.
const marks: Record<EmptyColor["key"], ReactNode> = {
  "deep-tech-purple": <IconGlobe />,
  "innovation-yellow": <IconCalendar />,
  "digital-pink": <IconSignError />,
};

// The brand colors of the tile, each once, in the place of the sample tool whose role it has:
// the first place of the tool, a list a filter left empty, and a place that failed to load.
// Electric Blue, the default, stands in every other place of the page, so it has no row here.
// The main action of a place takes the color of its tile, so each place is one color. A second
// action stays in the ink, in the outline look, as the second action of an Alert does.
export const EmptyColors = function EmptyColors() {
  return (
    <Section
      id="colors"
      title="Colors"
      text="The tile takes the brand color of the role of the place, and the main action takes the color of the tile. Electric Blue is the default, for a search and for every other place on this page.">
      <ul className="dash-between">
        {emptyColors.map((place) => (
          <Row
            key={place.key}
            width="full"
            name={place.name}
            description={place.description}
            code={`color="${place.key}"`}>
            <Empty className="max-w-xl">
              <EmptyMedia color={place.key}>{marks[place.key]}</EmptyMedia>
              <EmptyTitle>{place.title}</EmptyTitle>
              <EmptyDescription>{place.text}</EmptyDescription>
              <EmptyContent>
                {place.second === undefined ? null : (
                  <Button variant="outline" color="ink" size="small">
                    {place.second}
                  </Button>
                )}
                <Button color={place.key} size="small">
                  {place.main}
                </Button>
              </EmptyContent>
            </Empty>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
