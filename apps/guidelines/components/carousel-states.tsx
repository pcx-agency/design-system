import { classesForWidth, statesForCarousel } from "./carousel-data";
import { ExampleForCarousel } from "./carousel-example";
import { focusHeld } from "./focus-held";
import { Row } from "./row";
import { Section } from "./section";

// The carousel at each end of its slides, and from the keyboard, with two slides in view from
// the tablet width, so the three rows stay light. The two ends are live: the last one starts at
// its last slide, which with two in view is drawn at the last place. The focus row is a picture
// of the next button with the line the keyboard draws around it, since the carousel itself
// takes no focus.
export const StatesForCarousel = function StatesForCarousel() {
  return (
    <Section
      id="states"
      title="States"
      text="What the carousel shows at each end of its slides, and from the keyboard. A button at an end is half as strong and takes no press.">
      <ul className="dash-between">
        {statesForCarousel.map((state) => (
          <Row
            key={state.key}
            width="full"
            name={state.name}
            description={state.description}
            code={state.code}
            isPicture={state.key === "focus"}>
            <ExampleForCarousel
              label={state.label}
              width={classesForWidth.two}
              shape="standard"
              options={state.key === "last" ? { startIndex: 4 } : undefined}
              classesForNext={state.key === "focus" ? focusHeld : undefined}
            />
          </Row>
        ))}
      </ul>
    </Section>
  );
};
