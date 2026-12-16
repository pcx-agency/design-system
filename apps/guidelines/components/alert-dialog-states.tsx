import { alertDialogStates } from "./alert-dialog-data";
import { AlertDialogHeld } from "./alert-dialog-held";
import { SurfaceStates } from "./surface-states";

// The states of the alert dialog, each an alert dialog held open at its true width in a box of
// the page, with no scrim, and its words under it. Focus holds the outline on the cancel, so it
// shows without the keyboard.
export const AlertDialogStates = function AlertDialogStates() {
  return (
    <SurfaceStates
      text="Closed, an alert dialog is not in the page at all, and only its trigger stands there. Open, it takes the page over until a person chooses."
      states={alertDialogStates}>
      {(state) => (
        <AlertDialogHeld
          height="min-h-46 max-phone:min-h-58"
          isFocused={state.key === "focus"}
        />
      )}
    </SurfaceStates>
  );
};
