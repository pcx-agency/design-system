import { measuresForCarousel as measures } from "@pcx-agency/design-system/measures/carousel";

import { RuleList } from "./rule-list";
import { Section, Tag } from "./section";

// The measures come from the data beside the part, so a size is never typed twice. Only rules
// the carousel already follows. The owner sets the rules.
export const RulesForCarousel = function RulesForCarousel() {
  const rules = [
    "The carousel stands on embla-carousel-react, version 8.6.0, which only the file of the part names, so a change of package stays there. The package brings no style sheet: its look comes from our classes alone.",
    "A carousel is a named region, and its label is required. A screen reader says it with the word carousel, and says each slide as a group named by its place, such as 2 of 5, which the part works out itself.",
    "A slide that is out of view is inert: its links and fields leave the tab order and a screen reader passes it by. It comes back as soon as the package reports it in view. Every slide stays in the HTML, so a search engine reads all of them.",
    "The carousel itself takes no focus, as in ShadCN and the carousel pattern of the W3C. Tab reaches its previous button and then its next one, and Enter or Space presses a button.",
    "The left and right arrow keys move the slides one place while the focus is on one of the two buttons, also on a disabled one at an end. In a vertical carousel, the up and down arrow keys do it. In a slide they do nothing, so a field there keeps them.",
    "At the first and the last place a button is disabled, half as strong, and takes no press. It stays in the tab order, so the focus is not lost at an end.",
    "The status says the place in the small style in the muted ink, as a polite status, so a screen reader says it after each move. It counts the places the slides can stop at, so with two slides in view it counts one fewer than there are slides.",
    `Two slides stand ${measures.gap} pixels apart, and ${measures.room} pixels stand between the slides and the row of buttons under them. The width of a slide is the class of the caller, a plain fraction such as half, because the room stands inside each slide.`,
    "A carousel that starts at a later place is drawn there from the first paint, so the eye sees no move when the package starts. That holds for every place the slides can stop at.",
    `The buttons are the ghost look of the Button in the ink, ${measures.button} pixels tall and wide, and they take a press within ${measures.touch} pixels on a touch screen. They stand where the caller puts them inside the carousel, never outside its box, so a narrow window never scrolls sideways.`,
    "A drag moves the slides while the page still scrolls the other way. With reduced motion a slide jumps into place, also after a drag. A carousel never plays by itself, and it takes no plugin that would make it.",
    "A slide holds words a person can skip, never the only way to a thing. Every project in a slide also stands in a page of its own.",
  ];

  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the carousel already follows."
      head={<Tag>Proposed</Tag>}>
      <RuleList rules={rules} />
    </Section>
  );
};
