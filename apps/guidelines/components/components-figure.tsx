"use client";

import { color } from "@pcx-agency/design-system/color";
import { Button } from "@pcx-agency/design-system/components/button";
import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx-agency/design-system/components/toggle-group";
import { Fragment, useState } from "react";

import { ComponentStage } from "./component-stage";

type ColorKey = (typeof color.brands)[number]["key"];

type ColorChoiceProps = {
  chosen: ColorKey;
  choose: (next: ColorKey) => void;
  size: "small" | "large";
  // Where the group shows, as classes.
  className: string;
};

// The four brand colors, as a group with one choice. A second press on the color that is on
// would leave nothing chosen, so the group stores the next value only when there is one.
const ColorChoice = function ColorChoice({
  chosen,
  choose,
  size,
  className,
}: ColorChoiceProps) {
  return (
    <ToggleGroup<ColorKey>
      color={chosen}
      size={size}
      value={[chosen]}
      onValueChange={(next) => {
        const [first] = next;
        if (first) {
          choose(first);
        }
      }}
      aria-label="The color of the button"
      className={className}>
      {color.brands.map((brand) => (
        <ToggleGroupItem key={brand.key} value={brand.key}>
          {/* "Deep Tech Purple" is "Purple" in the group. */}
          {brand.name.split(" ").at(-1) ?? brand.name}
        </ToggleGroupItem>
      ))}
    </ToggleGroup>
  );
};

// The figure of the Components opening: a part that answers. The button stands enlarged on its
// guides, a toggle group under it sets its color, and the prop is read out as it changes.
//
// The button is enlarged with the zoom property, so its corners, its line and its letters grow
// together and it stays a real button. The factor follows the room the figure has at each
// width. The group comes in two sizes: large from the phone width up, and small below it,
// where the large one doesn't fit.
export const ComponentsFigure = function ComponentsFigure() {
  const [chosen, setChosen] = useState<ColorKey>("electric-blue");
  return (
    <Fragment>
      <ComponentStage size="h-[232px] w-full max-phone:h-48" isTight>
        <div className="flex [zoom:1.25] compact:[zoom:1.5] phone:[zoom:2.5] tablet:[zoom:2] laptop:[zoom:2.25] wide:[zoom:2.5]">
          <Button size="large" color={chosen}>
            Start a project
          </Button>
        </div>
      </ComponentStage>
      <ColorChoice
        chosen={chosen}
        choose={setChosen}
        size="large"
        className="max-phone:hidden"
      />
      <ColorChoice
        chosen={chosen}
        choose={setChosen}
        size="small"
        className="phone:hidden"
      />
      <figcaption
        className="mt-5 mb-10 code text-muted-ink max-tablet:mb-9"
        aria-live="polite">
        {`color="${chosen}"`}
      </figcaption>
    </Fragment>
  );
};
