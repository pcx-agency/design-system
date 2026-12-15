import { navigationMenuMeasures as measures } from "@pcx.agency/design-system/measures/navigation-menu";

import { RuleList } from "./rule-list";
import { Section } from "./section";

const { item, row, panel } = measures;

// The rules of the navigation menu, in words.
const rules = [
  `An item of the bar is ${item.height} pixels tall, in the small style at the semi-bold weight, with ${item.padding} pixels at each side and ${item.beside} pixels beside the chevron of a trigger.`,
  `The surface is the panel of the Menu: ${panel.offset} pixels under its trigger, ${measures.windowRoom} pixels inside the window, and never taller than the room under the trigger. It has no shadow and no arrow.`,
  `A panel is ${panel.width} pixels wide unless its caller sets another width, with ${panel.padding} pixels of padding. A link in it is ${row.height} pixels tall with a name only, and ${row.described} with its line of description.`,
  `Under the pointer, and while its panel is open, an item takes a wash of the ink at ${measures.wash} percent.`,
  `The current page carries \`aria-current\` and a line of ${measures.line} pixels in Electric Blue with round ends under its name, never a fill.`,
  `From one panel to the next the surface follows the size of the new links in ${measures.motion} milliseconds. With reduced motion it only appears.`,
  `A panel opens when the pointer rests on its trigger for ${measures.delay} milliseconds, and closes ${measures.closing} milliseconds after the pointer leaves. Hover never opens it on a touch screen: a tap does.`,
  "Tab moves through every trigger and link of the bar. From an open trigger, Tab moves into its panel, and from the last link of the panel on to the next item of the bar.",
  "The left and right arrow keys move between the items of the bar, and stop at its ends.",
  "The down arrow key opens the panel of a trigger. Enter or Space opens it, and closes it again.",
  "Inside a panel, the arrow keys move from link to link, and go round from the last to the first.",
  "Escape closes the panel and puts the focus back on its trigger. A press outside the menu, or the focus leaving it, closes the panel too.",
  `Every link is a real link with an address, inside a named \`nav\`. Base UI draws the surface as a \`nav\` of its own, so the menu names it apart from the bar: "Main" and "Main, links" by default.`,
  `On a touch screen an item takes a press within ${measures.touch} pixels each way.`,
  `On a phone the bar wraps onto a second line, the page never scrolls sideways, and the surface is never wider than the window less ${measures.windowRoom} pixels each side. A full menu of a website on a phone belongs in a Sheet.`,
  "A website leads with a top bar, and a tool with a Side bar. A screen never shows both, so a person has one place to look for the way.",
  "The top bar suits a website with a few pages and one action that sells. A tool with many places that a person moves between all day takes the Side bar.",
];

export const NavigationMenuRules = function NavigationMenuRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
