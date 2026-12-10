import { Section } from "./section";

// What is never done to the mark, each with the rule it breaks. They are written and never
// drawn: the owner does not want to see the mark in a wrong way, even as an example.
const cases = [
  {
    name: "Stretched",
    reason: "The mark keeps the proportion it was drawn in.",
  },
  { name: "Turned", reason: "The mark stands level, with its point up." },
  { name: "Taken apart", reason: "The two pieces stay together, as drawn." },
  { name: "Outlined", reason: "The mark is a filled shape, never a line." },
  { name: "In two colors", reason: "The whole mark is drawn in one color." },
  { name: "Crowded", reason: "Nothing stands inside its clear space." },
  {
    name: "With an effect",
    reason: "The mark takes no gradient, no glow and no shadow.",
  },
  { name: "Drawn again", reason: "The mark is always taken from its file." },
];

export const LogoMisuse = function LogoMisuse() {
  return (
    <Section
      id="misuse"
      title="Misuse"
      text="What is never done to the mark, in words only. These pages never draw the mark in a wrong way."
      isFlush>
      <ul className="grid grow grid-cols-2 gap-px bg-line max-narrow:grid-cols-1">
        {cases.map((entry) => (
          <li key={entry.name} className="bg-ground px-frame-padding py-9">
            <p className="label text-error-ink">Never</p>
            <h3 className="mt-2.5 text-title text-ink">{entry.name}</h3>
            <p className="mt-2 text-body text-pretty text-muted-ink">
              {entry.reason}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  );
};
