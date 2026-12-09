import { rowHeld, holdingClasses, statesForLinks } from "./item-data";
import { ItemProjects } from "./item-projects";
import { Row } from "./row";
import { Section } from "./section";

// The projects as linked rows, in their states: rest, hover and focus. The first list is live,
// so press a row or move to it with the keyboard. The other two are pictures of the list with
// its second row held in its look.
export const ItemLinks = function ItemLinks() {
  return (
    <Section
      id="linked"
      title="Linked"
      text="A link in the name makes the whole row pressable. A value and a chevron at its end say where the row leads.">
      <ul className="dash-between">
        {statesForLinks.map((state) => (
          <Row
            key={state.key}
            width="panel"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key !== "rest"}>
            <ItemProjects
              href="#linked"
              held={state.key === "rest" ? undefined : rowHeld}
              classesForHeld={holdingClasses[state.key]}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
