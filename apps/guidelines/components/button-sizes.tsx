import { Button } from "@pcx.agency/design-system/components/button";

import { buttonSizes } from "./button-data";
import { inWords } from "./opening-facts";
import { SizeCells } from "./size-cells";

// The button at each size, one cell for each. Every button is centered on the same line, so
// its words stand on one line across the cells and the heights can be compared.
export const ButtonSizes = function ButtonSizes() {
  return (
    <SizeCells
      text={`${inWords(buttonSizes.length)} sizes, and each height is a multiple of the unit of space.`}
      sizes={buttonSizes}>
      {(size) => <Button size={size.key}>Get started</Button>}
    </SizeCells>
  );
};
