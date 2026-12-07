import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { menuMeasures as measures } from "@pcx-agency/design-system/measures/menu";

import { Opening, PartFigure } from "./opening";
import { inWords } from "./opening-facts";

const { parts, row, panel, motion } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Row", detail: `${row.height}px` },
  { term: "Panel", detail: `${panel.minimumWidth}px` },
  { term: "Motion", detail: `${motion}ms` },
];

export const MenuOpening = function MenuOpening() {
  return (
    <Opening
      title="Menu"
      lead="A panel of actions that opens from any element, such as a button. The row under the pointer or the keyboard takes a solid field in Electric Blue, the color of what is active."
      facts={facts}
      figure={
        <PartFigure caption="The menu on its guides">
          <Menu>
            <MenuTrigger render={<Button size="large" />}>
              Open the menu
            </MenuTrigger>
            <MenuContent>
              <MenuItem>Start a project</MenuItem>
              <MenuItem>Save changes</MenuItem>
              <MenuItem>Share</MenuItem>
            </MenuContent>
          </Menu>
        </PartFigure>
      }
    />
  );
};
