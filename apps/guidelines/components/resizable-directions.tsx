import { exampleDirections } from "./resizable-data";
import { ResizableExample } from "./resizable-example";
import { Row } from "./row";
import { Section } from "./section";

// The two directions of a group, each in a frame of its own, live. The side by side example
// stands stacked below the tablet width, so it takes the taller frame there.
export const ResizableDirections = function ResizableDirections() {
  return (
    <Section
      id="directions"
      title="Directions"
      text="Panels stand side by side or stacked. Below the tablet width every example stands stacked, because two panels side by side are too narrow on a phone.">
      <ul className="dash-between">
        {exampleDirections.map((direction) => (
          <Row
            key={direction.key}
            width="full"
            name={direction.name}
            description={direction.description}
            code={direction.code}>
            <ResizableExample
              panels={direction.panels}
              labels={direction.labels}
              direction={direction.key}
              minSize={direction.key === "side" ? "20%" : "30%"}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
