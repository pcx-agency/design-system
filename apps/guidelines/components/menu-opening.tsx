import { color } from "@pcx-agency/design-system/color";
import { Button } from "@pcx-agency/design-system/components/button";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "@pcx-agency/design-system/components/menu";
import { menuMeasures as measures } from "@pcx-agency/design-system/measures/menu";

import { ComponentStage } from "./component-stage";
import { OpeningFacts, inWords } from "./opening-facts";

const { parts, rowHeight, panelMinimumWidth, motion } = measures;

const facts = [
  { term: "Parts", detail: inWords(parts) },
  { term: "Source", detail: "ShadCN" },
  { term: "Primitives", detail: "Base UI" },
  { term: "Row", detail: `${rowHeight}px` },
  { term: "Panel", detail: `${panelMinimumWidth}px` },
  { term: "Motion", detail: `${motion}ms` },
];

export const MenuOpening = function MenuOpening() {
  return (
    <section className="grid grid-cols-2 items-stretch max-tablet:block">
      <div className="col-span-full px-frame-padding pt-22 pb-12 max-tablet:pt-16 max-tablet:pb-9">
        <p className="flex items-center gap-3 label text-soft-ink">
          <span className="inline-flex gap-[3px]" aria-hidden="true">
            {color.brands.map((brand) => (
              <i
                key={brand.key}
                className="size-2.5 rounded-full inner-ring"
                style={{ backgroundColor: brand.css }}
              />
            ))}
          </span>
          Brand guidelines
        </p>
        <div className="@container">
          <h1 className="mt-7 -ml-[0.05em] text-display text-ink">Menu</h1>
        </div>
      </div>
      <div className="col-start-1 flex flex-col justify-end border-t border-line px-frame-padding py-10 max-tablet:py-8">
        <p className="max-w-[30em] text-lead text-muted-ink">
          A panel of actions that opens from any element, such as a button. The
          row under the pointer or the keyboard takes a solid field in Electric
          Blue, the color of what is active.
        </p>
      </div>
      <figure className="col-start-2 flex flex-col items-center justify-center border-t border-l border-line max-tablet:border-l-0">
        <ComponentStage size="h-[280px] w-full max-phone:h-60">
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
        </ComponentStage>
        <figcaption className="mb-10 label max-tablet:mb-9">
          The menu on its guides
        </figcaption>
      </figure>
      <OpeningFacts facts={facts} />
    </section>
  );
};
