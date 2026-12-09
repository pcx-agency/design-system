import { classesForWidth, widthsForCarousel } from "./carousel-data";
import { ExampleForCarousel } from "./carousel-example";
import { Row } from "./row";
import { Section } from "./section";

// How many slides stand in view at once, which the class of a slide sets. The three rows are
// live carousels as wide as the column, so a person can drag them, press their buttons or use
// the arrow keys from a button.
export const SlidesForCarousel = function SlidesForCarousel() {
  return (
    <Section
      id="slides"
      title="Slides"
      text="The width of a slide is the class its caller gives it. Every example keeps the buttons in a row under the slides, with the place at the start of the row.">
      <ul className="dash-between">
        {widthsForCarousel.map((width) => (
          <Row
            key={width.key}
            width="full"
            name={width.name}
            description={width.description}
            code={width.code}>
            <ExampleForCarousel
              label={width.label}
              width={classesForWidth[width.key]}
              shape={width.shape}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
