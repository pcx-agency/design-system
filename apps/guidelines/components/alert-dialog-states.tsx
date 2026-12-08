import { alertDialogStates } from "./alert-dialog-data";
import { AlertDialogHeld } from "./alert-dialog-held";
import { Row } from "./row";
import { Section } from "./section";

// The states of the alert dialog, each an alert dialog held open at its true width in a box of
// the page, with no scrim, and its words under it. Focus holds the outline on the cancel, so it
// shows without the keyboard. A row that only pictures a state makes it inert. Closed, the
// alert dialog is not in the page at all, which the text of the section says.
export const AlertDialogStates = function AlertDialogStates() {
  return (
    <Section
      id="states"
      title="States"
      text="Closed, an alert dialog is not in the page at all, and only its trigger stands there. Open, it takes the page over until a person chooses.">
      <ul className="dash-between">
        {alertDialogStates.map((state) => (
          <Row
            key={state.key}
            width="full"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture>
            <AlertDialogHeld
              height="h-46 max-phone:h-[210px]"
              isFocused={state.key === "focus"}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
