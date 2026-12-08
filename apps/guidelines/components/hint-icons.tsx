import { Button } from "@pcx-agency/design-system/components/button";
import {
  Hint,
  HintContent,
  HintProvider,
  HintTrigger,
} from "@pcx-agency/design-system/components/hint";
import {
  IconCheck,
  IconChevron,
  IconClose,
  IconMore,
} from "@pcx-agency/design-system/components/icons";
import type { ReactNode } from "react";

import { hintActions } from "./hint-data";
import { Row } from "./row";
import { Section } from "./section";

const icons: Record<string, ReactNode> = {
  close: <IconClose />,
  more: <IconMore />,
  done: <IconCheck />,
  next: <IconChevron />,
};

// A row of icon buttons, each with its hint. The hint repeats the `aria-label` of its
// button: the label is what a screen reader and a touch screen get.
export const HintIcons = function HintIcons() {
  return (
    <Section
      id="icons"
      title="Icons"
      text="A button with only an icon has no words, so its hint gives them. Rest the pointer on one, or reach it with the keyboard. A touch screen never shows a hint.">
      <HintProvider>
        <ul className="dash-between">
          {hintActions.map((action) => (
            <Row
              key={action.key}
              width="small"
              name={action.label}
              description={action.description}
              code={`aria-label="${action.label}"`}>
              <Hint>
                <HintTrigger
                  render={
                    <Button
                      variant="outline"
                      color="ink"
                      size="icon"
                      aria-label={action.label}
                    />
                  }>
                  {icons[action.key]}
                </HintTrigger>
                <HintContent>{action.label}</HintContent>
              </Hint>
            </Row>
          ))}
        </ul>
      </HintProvider>
    </Section>
  );
};
