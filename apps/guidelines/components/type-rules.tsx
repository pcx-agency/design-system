import { Section, Tag } from "./section";

// Only rules the Color and Typography pages already follow. The owner sets the rules.
const rules = [
  "A page title is set in a display style, in the display weight.",
  "Section titles and the names of things are bold. Running text is medium.",
  "Labels are small, set in capitals, with open letter spacing.",
  "Codes and token names are set in the mono family.",
  "Numbers are set in tabular figures, so they line up in a column.",
  "Every fixed size and line height is an even number of pixels.",
];

export const TypeRules = function TypeRules() {
  return (
    <Section
      id="rules"
      title="Rules"
      text="A few rules the pages of these guidelines already follow."
      head={<Tag>Proposed</Tag>}>
      <ul className="dash-between">
        {rules.map((rule) => (
          <li
            key={rule}
            className="flex items-start gap-4 py-5 text-heading text-ink first:pt-0 last:pb-0">
            {/* The point stands level with the first line of its rule. */}
            <i
              className="mt-2 point flex-none text-frame-ink"
              aria-hidden="true"
            />
            {rule}
          </li>
        ))}
      </ul>
    </Section>
  );
};
