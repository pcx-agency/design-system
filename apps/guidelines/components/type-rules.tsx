import { typography } from "@pcx.agency/design-system/typography";

import { RuleList } from "./rule-list";
import { Section } from "./section";

// The two sizes of the rule on small text, read from the package, so none is typed here.
const body = typography.styles.find((style) => style.key === "body");
const small = typography.styles.find((style) => style.key === "small");

// The rules of the type, in words.
const rules = [
  "A page title is set in a display style, in the display weight, so it is the strongest thing on its page.",
  "Section titles and names set as headings are bold. In a part, the name of a row and a link are semi-bold. Running text is medium.",
  "The label style is small, set in capitals, with open letter spacing. The Label of a field is another thing: small and semi-bold, with no capitals.",
  "Codes and token names are set in the mono family, so they read as code, apart from the words around them.",
  "Numbers are set in tabular figures, so they line up in a column.",
  "A large number is set a little open, so its figures never touch.",
  "Every fixed size and line height is an even number of pixels, so half of each is a whole pixel and text centers exactly.",
  `The words of a page are at least ${String(body?.size)} pixels. Only the helper line of a part, such as the description of a field, stays at ${String(small?.size)} pixels.`,
  "A few words in large type stand out in a Marker, never in italics. A Marker takes one color: a brand color, or Slate for words without one.",
  "In display type a Marker is tight, on one line. A full stop or a comma after it stays on its line.",
];

export const TypeRules = function TypeRules() {
  return (
    <Section id="rules" title="Rules">
      <RuleList rules={rules} />
    </Section>
  );
};
