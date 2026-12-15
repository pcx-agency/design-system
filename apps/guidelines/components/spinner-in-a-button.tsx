import { Button } from "@pcx.agency/design-system/components/button";
import { Spinner } from "@pcx.agency/design-system/components/spinner";

import { Row } from "./row";
import { Section } from "./section";
import { savingWord, spinnerButtons } from "./spinner-data";

// The Button at each size while it saves: waiting, with the spinner before its word. The
// button sizes the ring as it sizes every mark inside it, so the spinner sets no size here. The
// word says what is under way, so the spinner has an empty label. Each row is a picture.
export const SpinnerInAButton = function SpinnerInAButton() {
  return (
    <Section
      id="in-a-button"
      title="In a button"
      text="While a button waits for its answer, it keeps its color and takes no press, and the spinner stands before its word, in the place of an icon.">
      <ul className="dash-between">
        {spinnerButtons.map((button) => (
          <Row
            key={button.key}
            width="large"
            name={button.name}
            description={button.description}
            value={`${button.ring}px`}
            code={`<Spinner label="" data-icon="inline-start" />`}
            isPicture>
            <Button size={button.key} isWaiting>
              <Spinner label="" data-icon="inline-start" />
              {savingWord}
            </Button>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
