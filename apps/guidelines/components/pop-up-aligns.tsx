"use client";

import { PopUpBeside } from "./pop-up-beside";
import { Row } from "./row";
import { Section } from "./section";

// The alignments along the edge of the trigger, in one row: a trigger with its panel held open
// at the end, beside the words that name the three values. The trigger is live and opens the
// same panel at the same place.
export const PopUpAligns = function PopUpAligns() {
  return (
    <Section
      id="alignments"
      title="Alignments"
      text="Along the edge of its trigger, the panel stands at the start, the center or the end. Start is the default; end suits a trigger at the end of a bar or a row.">
      <ul className="dash-between">
        <Row
          width="panel"
          name="End"
          description="The panel and its trigger share their end edge, for a trigger at the end of a bar or a row. Start shares the start edge and is the default, and center puts the middle of the panel under the middle of the trigger."
          code='align="end"'>
          <PopUpBeside align="end" />
        </Row>
      </ul>
    </Section>
  );
};
