import { dialogStates } from "./dialog-data";
import { DialogHeld } from "./dialog-held";
import { SurfaceStates } from "./surface-states";

// The states of the dialog, each a dialog held open at its true width in a box of the page,
// with no scrim, and its words under it. Focus holds the outline on the field, so it shows
// without the keyboard.
export const DialogStates = function DialogStates() {
  return (
    <SurfaceStates
      text="Closed, a dialog is not in the page at all, and only its trigger stands there. Open, it takes the page over and holds the focus."
      states={dialogStates}>
      {(state) => (
        <DialogHeld
          kind="page"
          height="min-h-67 max-phone:min-h-79"
          isFocused={state.key === "focus"}
        />
      )}
    </SurfaceStates>
  );
};
