import { sheetStates } from "./sheet-data";
import { SheetHeld } from "./sheet-held";
import { SurfaceStates } from "./surface-states";

// The states of the sheet, each a sheet held open at the right edge of a window drawn in the
// page, at its true size, over the list it is opened from, and its words under it. Focus holds
// the outline on Close, so it shows without the keyboard.
export const SheetStates = function SheetStates() {
  return (
    <SurfaceStates
      text="Closed, a sheet is not in the page at all, and only its trigger stands there. Open, it stands at its edge and holds the focus."
      states={sheetStates}>
      {(state) => (
        <SheetHeld
          box="h-80 w-full border border-line max-phone:h-96"
          isFocused={state.key === "focus"}
        />
      )}
    </SurfaceStates>
  );
};
