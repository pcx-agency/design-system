import { dialogStates } from "./dialog-data";
import { DialogHeld } from "./dialog-held";
import { Row } from "./row";
import { Section } from "./section";

// The states of the dialog, each a dialog held open at its true width in a box of the page,
// with no scrim, and its words under it. Focus holds the outline on the field, so it shows
// without the keyboard. A row that only pictures a state is a picture, so the row makes it
// inert. Closed, the dialog is not in the page at all, which the text of the section says.
export const DialogStates = function DialogStates() {
  return (
    <Section
      id="states"
      title="States"
      text="Closed, a dialog is not in the page at all, and only its trigger stands there. Open, it takes the page over and holds the focus.">
      <ul className="dash-between">
        {dialogStates.map((state) => (
          <Row
            key={state.key}
            width="full"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture>
            <DialogHeld
              kind="page"
              height="h-67 max-phone:h-[294px]"
              isFocused={state.key === "focus"}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
