"use client";

import { Button } from "@pcx-agency/design-system/components/button";
import {
  PopUp,
  PopUpTrigger,
} from "@pcx-agency/design-system/components/pop-up";
import { useState } from "react";

import { inWords } from "./opening-facts";
import { popUpAligns } from "./pop-up-data";
import { PopUpSample } from "./pop-up-sample";
import { Readout } from "./readout";
import { readoutWords } from "./readout-words";
import { Row } from "./row";
import { Section } from "./section";

// The three alignments along the edge of the trigger, with the panel under it. The alignment
// of the last panel opened is read out beside the rows.
export const PopUpAligns = function PopUpAligns() {
  const [last, setLast] = useState<string>(readoutWords.none);

  return (
    <Section
      id="alignments"
      title="Alignments"
      text={`Along the edge of its trigger, the panel stands at the start, the center or the end. Open each of the ${inWords(popUpAligns.length).toLowerCase()} to compare them.`}
      isFlush
      head={
        <Readout label={readoutWords.alignment} className="mt-7">
          {last}
        </Readout>
      }>
      <ul className="flex grow flex-col justify-center dash-between px-frame-padding py-14 max-tablet:py-9">
        {popUpAligns.map((align) => (
          <Row
            key={align.key}
            width="large"
            description={align.description}
            code={`align="${align.key}"`}>
            <PopUp
              onOpenChange={(isOpen) => {
                if (isOpen) {
                  setLast(align.name);
                }
              }}>
              <PopUpTrigger
                render={
                  <Button variant="outline" color="ink" className="w-full" />
                }>
                {align.name}
              </PopUpTrigger>
              <PopUpSample align={align.key} />
            </PopUp>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
