import { drawerStates } from "./drawer-data";
import { DrawerHeld } from "./drawer-held";
import { SurfaceStates } from "./surface-states";

// The states of the drawer, each a drawer held at the bottom of a window drawn in the page, at
// its true size, over the screen of its project, and its words under it. The window is 640
// pixels wide, the widest a drawer at the bottom gets, so the drawer reaches both sides of it
// and cuts through no line of the screen at its sides. It is as tall as the drawer and the head
// of that screen, on a phone too, where the actions stack, so the edge of the drawer never
// cuts through a line of the screen. Dragged pulls it part of the way down, as a finger does.
// Focus holds the outline on Close, so it shows without the keyboard.
export const DrawerStates = function DrawerStates() {
  return (
    <SurfaceStates
      text="Closed, a drawer is not in the page at all, and only its trigger stands there. Open, it stands at its edge and follows the finger."
      states={drawerStates}>
      {(state) => (
        <DrawerHeld
          box="h-70 w-160 border border-line max-phone:h-[346px]"
          isFocused={state.key === "focus"}
          isDragged={state.key === "dragged"}
        />
      )}
    </SurfaceStates>
  );
};
