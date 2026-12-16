import { groupRows } from "./combo-box-data";
import { ComboBoxHeld } from "./combo-box-held";
import { Row } from "./row";
import { Section } from "./section";

// Choices in named groups, and the panel that found nothing. Each is a picture of the combo box
// held open, at the start of the first column of its row, with its words beside it. The types
// of a project are the choices, as on the Select page.
export const ComboBoxGroups = function ComboBoxGroups() {
  return (
    <Section
      id="groups"
      title="Groups"
      text="Choices can stand in named groups. Type a name that is not in the list to see the panel with nothing in it.">
      <ul className="dash-between">
        {groupRows.map((row) => (
          <Row
            key={row.key}
            width="panel"
            name={row.name}
            description={row.description}
            code={row.code}
            isPicture>
            <ComboBoxHeld kind={row.key === "groups" ? "groups" : "nothing"} />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
