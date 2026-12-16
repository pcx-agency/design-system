import { Button } from "@pcx.agency/design-system/components/button";
import { ButtonGroup } from "@pcx.agency/design-system/components/button-group";
import { IconChevron } from "@pcx.agency/design-system/components/icons";

import { buttonGroupSizes } from "./button-group-data";
import { inWords } from "./opening-facts";
import { SizeCells } from "./size-cells";

// The group at each size, one cell for each, built as the sizes of the button are. The group
// takes no size of its own: the buttons inside it do, and they are the heights of the button.
// Every group is centered on the same line, and its name and height share the line under it,
// so the names, the heights and the codes stand on one line across the cells. Each group is a
// word and an icon, so the large one fits its cell at every width where the cells stand side by
// side. The icon takes the twin of the size, the one with the same height.
const iconSizes = {
  small: "icon-small",
  default: "icon",
  large: "icon-large",
} as const;

export const ButtonGroupSizes = function ButtonGroupSizes() {
  return (
    <SizeCells
      text={`${inWords(buttonGroupSizes.length)} sizes, the same as the button. The size is set on each button.`}
      sizes={buttonGroupSizes}>
      {(size) => (
        <ButtonGroup aria-label={`Project actions, ${size.name.toLowerCase()}`}>
          <Button variant="outline" size={size.key}>
            Share
          </Button>
          <Button
            variant="outline"
            size={iconSizes[size.key]}
            aria-label="More ways to share">
            <IconChevron className="rotate-90" />
          </Button>
        </ButtonGroup>
      )}
    </SizeCells>
  );
};
