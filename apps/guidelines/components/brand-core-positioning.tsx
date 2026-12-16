import { Marker } from "@pcx.agency/design-system/components/marker";

import { MarkerLegend } from "./marker-legend";
import { WideSection } from "./section";

// The four parts of the accepted positioning statement. Read in order, their texts give
// the statement word for word. Each part takes one brand color, for its marker in the specimen
// and its name in the legend.
const parts = [
  {
    label: "Audience",
    text: "For business owners who sell online",
    ink: "text-electric-blue-ink",
    color: "electric-blue" as const,
  },
  {
    label: "Problem",
    text: "and lose sales to problems in how their websites were built,",
    ink: "text-digital-pink-ink",
    color: "digital-pink" as const,
  },
  {
    label: "Category",
    text: "PCX is the web engineering agency",
    ink: "text-deep-tech-purple-ink",
    color: "deep-tech-purple" as const,
  },
  {
    label: "Difference",
    text: "that finds the cause before it proposes any work. Then it builds or re-engineers the website from the foundation, where theme changes, plugins and quick patches can’t reach.",
    ink: "text-innovation-yellow-ink",
    color: "innovation-yellow" as const,
  },
];

// The positioning statement as a specimen, the way the Logo page shows the construction of the
// mark: the statement once, large, across the full width, each of its four parts highlighted
// in a brand color of its own, a light wash inside a thin dashed line. A legend over it names
// the four highlights, so nothing stands between the lines and the specimen is the same at
// every width.
export const CorePositioning = function CorePositioning() {
  return (
    <WideSection
      id="positioning"
      title="Positioning"
      text="The one statement every PCX text starts from, and its four parts.">
      <figure className="px-frame-padding pb-20 max-tablet:pb-14">
        {/* The legend: the highlight of each part, small, beside its name. */}
        <figcaption>
          <MarkerLegend items={parts} />
        </figcaption>
        <p className="mt-9 max-w-measure-short text-[clamp(22px,3.6vw,52px)] leading-[1.75] font-bold tracking-[-0.04em] text-ink max-tablet:mt-7">
          {parts.map((part, index) => (
            <span key={part.label}>
              {index === 0 ? null : " "}
              {/* The statement is the one specimen of the page, so its marker takes a little
                  more room than one in a sentence. */}
              <Marker color={part.color} className="px-[0.22em] py-[0.08em]">
                {/* The part is named for a screen reader, which the colors do not reach. */}
                <span className="sr-only">{part.label}: </span>
                {part.text}
              </Marker>
            </span>
          ))}
        </p>
      </figure>
    </WideSection>
  );
};
