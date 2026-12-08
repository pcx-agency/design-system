import { Toggle } from "@pcx-agency/design-system/components/toggle";

import { inWords } from "./opening-facts";
import { SizeCells } from "./size-cells";
import { toggleSizes } from "./toggle-data";

// The toggle at each size, one cell for each. Every toggle is centered on the same line, so
// its words stand on one line across the cells and the heights can be compared. They are the
// heights of the button.
export const ToggleSizes = function ToggleSizes() {
  return (
    <SizeCells
      text={`${inWords(toggleSizes.length)} sizes, the same as the button. Each height is a multiple of the unit of space.`}
      sizes={toggleSizes}>
      {(size) => (
        <Toggle size={size.key} defaultPressed>
          Show grid
        </Toggle>
      )}
    </SizeCells>
  );
};
