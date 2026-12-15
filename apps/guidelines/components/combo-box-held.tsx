"use client";

import {
  ComboBox,
  ComboBoxInput,
} from "@pcx.agency/design-system/components/combo-box";
import { Field } from "@pcx.agency/design-system/components/field";
import { Fragment } from "react";

import { ProjectPanel, TypePanel } from "./combo-box-choices";
import {
  hoverValue,
  projectItems,
  projectWords,
  typeGroups,
  typeWords,
} from "./combo-box-data";
import { LayerHeld, stayInPlace } from "./layer-held";
import { rowPointed } from "./menu-shown";

export type PictureKind = "open" | "hover" | "groups" | "nothing";

// The height of each box: the label of the field, 20, and 8 under it, the field, 40, then 8,
// and the panel. The panel of the six projects is its two lines, 8 of padding and six rows of
// 40. The panel of the types is its two lines, 8 of padding, two names of 32, five rows of 40,
// and the line between the groups with 4.5 above and below it. The panel that found nothing is
// its two lines and its words, 48. A change to the measures of the combo box changes these
// heights. Each is written in full, so Tailwind finds it.
const heights: Record<PictureKind, string> = {
  open: "h-[326px]",
  hover: "h-[326px]",
  groups: "h-[360px]",
  nothing: "h-[126px]",
};

// The row held under the pointer in the picture of the hover state: the Electric Blue field of
// a highlighted row, which the combo box shares with the Menu, held on without a pointer.
const rowHeld = { [hoverValue]: rowPointed };

type PropsForComboBoxHeld = { kind: PictureKind };

// The field of the combo box in a box, which the panel of the picture stands under.
const inputOf = function inputOf(container: HTMLElement) {
  return container.querySelector<HTMLElement>("[data-slot=combo-box-input]");
};

// A combo box held open for a picture: its field at the top of the box, and its panel under it,
// as wide as the field. The box is inert, so the picture takes no focus and no press, and a
// screen reader passes it by. The field and the panel stand on two combo boxes, both open: a
// combo box whose panel opens beside its own field hides the rest of the page from a screen
// reader, so the field has no panel, and the panel has no field. The panel stands outside the
// Field, so the two never share an ID, and under the field, its anchor. The combo boxes are not
// modal, so they never hold the scroll of the page, and the panel stands in the box, so it
// scrolls under the top bar. A picture holds no chosen value: Base UI scrolls the chosen row
// into view as the panel opens, and the window with it, so the page would move on its own.
export const ComboBoxHeld = function ComboBoxHeld({
  kind,
}: PropsForComboBoxHeld) {
  const isType = kind === "groups" || kind === "nothing";
  const words = isType ? typeWords : projectWords;
  const typed = kind === "nothing" ? typeWords.typed : undefined;
  return (
    <LayerHeld className={`${heights[kind]} w-full`}>
      {(container) => (
        <Fragment>
          <Field label={words.label}>
            <ComboBox defaultInputValue={typed} open>
              <ComboBoxInput placeholder={words.placeholder} />
            </ComboBox>
          </Field>
          <ComboBox
            items={isType ? typeGroups : projectItems}
            defaultInputValue={typed}
            open>
            {isType ? (
              <TypePanel
                container={container}
                anchor={() => inputOf(container)}
                collisionAvoidance={stayInPlace}
                className="max-h-none"
              />
            ) : (
              <ProjectPanel
                container={container}
                anchor={() => inputOf(container)}
                collisionAvoidance={stayInPlace}
                className="max-h-none"
                rowClasses={kind === "hover" ? rowHeld : {}}
              />
            )}
          </ComboBox>
        </Fragment>
      )}
    </LayerHeld>
  );
};
