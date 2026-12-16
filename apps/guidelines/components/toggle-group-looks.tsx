"use client";

import {
  ToggleGroup,
  ToggleGroupItem,
} from "@pcx.agency/design-system/components/toggle-group";
import { useId, useState } from "react";

import { inWords } from "./opening-facts";
import { Row } from "./row";
import { Section } from "./section";
import { toggleGroupLooks } from "./toggle-group-data";
import type { ToggleGroupLook, ToggleGroupMoment } from "./toggle-group-data";

type MomentProps = {
  look: ToggleGroupLook["key"];
  moment: ToggleGroupMoment;
};

// One group of the sample tool, under its label, which names it. It keeps one choice on: a
// second press on the item that is on would leave nothing chosen, so it stores the next value
// only when it isn't empty.
const Moment = function Moment({ look, moment }: MomentProps) {
  const [value, setValue] = useState<string[]>([moment.on]);
  const groupName = useId();
  return (
    <div
      className={`grid content-start justify-items-start gap-2 ${moment.orientation === "vertical" ? "phone:col-start-2 phone:row-span-2 phone:row-start-1" : ""}`}>
      <p id={groupName} className="text-small text-muted-ink">
        {moment.label}
      </p>
      <ToggleGroup
        variant={look}
        color={moment.color}
        orientation={moment.orientation}
        value={value}
        onValueChange={(next) => {
          if (next.length > 0) {
            setValue(next);
          }
        }}
        aria-labelledby={groupName}>
        {moment.items.map((item) => (
          <ToggleGroupItem key={item.value} value={item.value}>
            {item.name}
          </ToggleGroupItem>
        ))}
      </ToggleGroup>
    </div>
  );
};

// Each look once, in a row of its own as wide as the block: the range and the view of a
// project in rows, one over the other, and its stage in a column beside them, in the ink of
// the theme and in brand colors. On a phone the three stand one under another. The groups are
// real, so they answer the pointer and the keyboard.
export const ToggleGroupLooks = function ToggleGroupLooks() {
  return (
    <Section
      id="looks"
      title="Looks"
      text={`${inWords(toggleGroupLooks.length)} looks, in the ink of the theme and in the brand colors. A row of items is as high as a button.`}>
      <ul className="dash-between">
        {toggleGroupLooks.map((look) => (
          <Row
            key={look.key}
            width="full"
            name={look.name}
            description={look.description}
            code={`variant="${look.key}"`}>
            {/* The columns have a width of their own, so each group starts on the line of the
                same group in the other row, whatever the width of its items. */}
            <div className="grid grid-cols-[16rem] justify-center gap-x-12 gap-y-6 max-phone:w-full max-phone:justify-start phone:grid-cols-[16rem_112px]">
              {look.moments.map((moment) => (
                <Moment key={moment.key} look={look.key} moment={moment} />
              ))}
            </div>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
