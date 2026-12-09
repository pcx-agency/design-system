import { wordsForVertical } from "./carousel-data";
import { ExampleForCarousel } from "./carousel-example";
import { Row } from "./row";
import { Section } from "./section";

// The window of the vertical carousel is as tall as one whole slide: the wide picture, which is
// nine sixteenths of the width of the carousel, then the 16 pixels and the sentence under it.
// The carousel is a container, so the window reads its width. On a phone the sentence takes
// two lines, so the window takes more room there.
const windowForVertical =
  "h-[calc(56.25cqi+--spacing(11))] max-narrow:h-[calc(56.25cqi+--spacing(18))]";

// The vertical carousel: the slides stand in a column inside a window of a fixed height, and the
// chevrons turn to point up and down.
export const ColumnForCarousel = function ColumnForCarousel() {
  return (
    <Section
      id="vertical"
      title="Vertical"
      text="With the orientation set to vertical, the slides stand in a column, and the up and down arrow keys move them.">
      <ul>
        <Row
          width="full"
          name={wordsForVertical.name}
          description={wordsForVertical.description}
          code={wordsForVertical.code}>
          <ExampleForCarousel
            label={wordsForVertical.label}
            orientation="vertical"
            windowClasses={windowForVertical}
            className="@container w-full pb-2"
          />
        </Row>
      </ul>
    </Section>
  );
};
