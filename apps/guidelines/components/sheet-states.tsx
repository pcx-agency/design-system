import { Row } from "./row";
import { Section } from "./section";
import { sheetStates } from "./sheet-data";
import { SheetHeld } from "./sheet-held";

// The states of the sheet, each a sheet held open at the right edge of a window drawn in the
// page, at its true size, over the list it is opened from, and its words under it. Focus holds
// the outline on Close, so it shows without the keyboard. A row that only pictures a state is a
// picture, so it takes no focus and no press. Closed, the sheet is not in the page at all, which
// the text of the section says.
export const SheetStates = function SheetStates() {
  return (
    <Section
      id="states"
      title="States"
      text="Closed, a sheet is not in the page at all, and only its trigger stands there. Open, it stands at its edge and holds the focus.">
      <ul className="dash-between">
        {sheetStates.map((state) => (
          <Row
            key={state.key}
            width="full"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture>
            <SheetHeld
              box="h-80 w-full border border-line max-phone:h-92"
              isFocused={state.key === "focus"}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
