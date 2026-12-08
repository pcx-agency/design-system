"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  PopUp,
  PopUpTrigger,
} from "@pcx-agency/design-system/components/pop-up";
import { useState } from "react";

import { inWords } from "./opening-facts";
import { popUpSides } from "./pop-up-data";
import { PopUpSample } from "./pop-up-sample";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

// The four sides, each opened from a button. The side of the last panel opened is read out
// beside the rows. A panel that has no room on its side opens on the other one.
export const PopUpSides = function PopUpSides() {
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="sides"
      title="Sides"
      text={`The panel opens on any of ${inWords(popUpSides.length).toLowerCase()} sides of its trigger. Open one to see where its panel stands.`}
      isFlush
      head={
        <Readout label={readoutWords.side} className="mt-7">
          {last}
        </Readout>
      }>
      <ul className="flex grow flex-col justify-center dash-between px-frame-padding py-14 max-tablet:py-9">
        {popUpSides.map((side) => (
          <Row
            key={side.key}
            width="large"
            description={side.description}
            code={`side="${side.key}"`}>
            <PopUp
              onOpenChange={(isOpen) => {
                if (isOpen) {
                  setLast(side.name);
                }
              }}>
              <PopUpTrigger
                render={
                  <Button variant="outline" color="ink" className="w-full" />
                }>
                {side.name}
              </PopUpTrigger>
              <PopUpSample side={side.key} />
            </PopUp>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
