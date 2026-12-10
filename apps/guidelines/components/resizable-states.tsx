import { sharesInDrag, exampleStates, statePanels } from "./resizable-data";
import type { ExampleState } from "./resizable-data";
import { ResizableExample } from "./resizable-example";
import { StatesSection } from "./states-section";

// The grip is the one child of the handle, so the classes that hold a state are set from the
// handle. Under the pointer and while dragged the grip is Electric Blue and grows along the
// line, which stands vertical side by side and lies flat when the panels stack.
const blue = "[&>span]:bg-electric-blue-ink";
const grown = `${blue} aria-[orientation=vertical]:[&>span]:scale-y-125 aria-[orientation=horizontal]:[&>span]:scale-x-125`;

// With the focus the grip is blue, and the outline of the button stands around it: the line
// and the room of `focusHeld`, worn by the grip, as the part draws it from the keyboard.
const focused = `${blue} [&>span]:outline-(length:--line-strong) [&>span]:outline-offset-focus`;

// The classes that hold the line in its state, so it shows without a pointer or the keyboard.
// A held state is for the eye only: the row that holds it is a picture, and the package never
// sees a pointer there.
const held: Record<ExampleState["key"], string | undefined> = {
  rest: undefined,
  hover: grown,
  dragged: grown,
  focus: focused,
  disabled: undefined,
};

// Stacked below the tablet width, each panel keeps room for its name and its share at the
// smallest size of the live row.
const heights = { side: "h-32 max-tablet:h-48", stacked: "h-48" };

// The panels of a row, with ids of its own, so no ID stands twice on the page. In the row of a
// drag the line stands moved, and the shares show it.
const panelsFor = function panelsFor(key: ExampleState["key"]) {
  return statePanels.map((panel, index) => ({
    ...panel,
    id: `${panel.id}-${key}`,
    size: key === "dragged" ? (sharesInDrag[index] ?? panel.size) : panel.size,
  }));
};

// The states of the line, in two panels each. The rest row is live, so a person can drag it and
// see the hover, the drag and the focus come on their own. The other rows hold their state.
export const ResizableStates = function ResizableStates() {
  return (
    <StatesSection
      text="What the line shows in each state. Drag the first one, or focus it and press an arrow key, and watch it take the others."
      width="full"
      states={exampleStates}
      live="rest">
      {(state) => (
        <ResizableExample
          panels={panelsFor(state.key)}
          labels={["Resize pages"]}
          heights={heights}
          minSize="30%"
          handleClassName={held[state.key]}
          isDisabled={state.key === "disabled"}
        />
      )}
    </StatesSection>
  );
};
