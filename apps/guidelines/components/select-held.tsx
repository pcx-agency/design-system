"use client";

import {
  Select,
  SelectContent,
  SelectTrigger,
  SelectValue,
} from "@pcx-agency/design-system/components/select";
import { useState } from "react";

import { LayerHeld, stayInPlace } from "./layer-held";
import { projectStory } from "./project-story";
import { TypeChoices } from "./select-choices";
import { typeItems, typeValue } from "./select-data";

type PropsForSelectHeld = {
  // The name of the state, for the name of the trigger.
  name: string;
  // The value of a row that can't be chosen, to show the disabled row.
  valueDisabled?: string;
};

// A select held open for a picture: the trigger at the top of the box, as wide as the field
// column, and its panel under it, as wide as the trigger. The box is as tall as the trigger,
// the 8 pixels between them and the panel of two groups: 40, then 8, then five rows of 40, two
// names of 32, a line of 10 and 10 of padding and line, so 332 pixels. A change to the measures
// of the select changes this height. The box is inert, so the picture takes no focus and no
// press, and a screen reader passes it by. The select is not modal, so it never holds the
// scroll of the page, and the panel stands in the box, so it scrolls under the top bar.
//
// When a select opens, Base UI scrolls its chosen row into view, and the window with it, before
// the panel has found its place in the box. So the picture opens with no value, and takes its
// value only once the panel stands in the box, which Base UI doesn't scroll to: the page never
// moves on its own.
export const SelectHeld = function SelectHeld({
  name,
  valueDisabled,
}: PropsForSelectHeld) {
  const [value, setValue] = useState<string | null>(null);

  return (
    <LayerHeld className="h-[332px] w-full">
      {(container) => (
        <Select
          items={typeItems}
          value={value}
          open
          modal={false}
          onOpenChangeComplete={(next) => {
            if (next) {
              setValue(typeValue);
            }
          }}>
          <SelectTrigger
            aria-label={`${projectStory.type.label}, ${name.toLowerCase()}`}
            tabIndex={-1}>
            <SelectValue placeholder={projectStory.type.placeholder} />
          </SelectTrigger>
          <SelectContent
            container={container}
            collisionAvoidance={stayInPlace}
            className="max-h-none">
            <TypeChoices valueDisabled={valueDisabled} />
          </SelectContent>
        </Select>
      )}
    </LayerHeld>
  );
};
