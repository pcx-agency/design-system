import { MarkerPhrase } from "@pcx.agency/design-system/components/marker";

import { markerSummary as summary } from "./marker-data";
import { ScreenHead } from "./screen";
import { Section } from "./section";

// The weekly summary of a project in the sample tool: a head, then one paragraph with the words
// the client must act on under a marker. One marker in a paragraph is enough, so it is the
// first thing the eye finds.
export const MarkerInUse = function MarkerInUse() {
  return (
    <Section
      id="in-use"
      title="In use"
      text="The weekly summary of a project. One marker holds the words the client must act on, and the rest of the paragraph stays plain.">
      <ScreenHead title={summary.title} text={summary.line} />
      <p className="mt-6 max-w-[34em] text-lead leading-marked text-pretty text-ink">
        {summary.before}
        <MarkerPhrase
          color="electric-blue"
          marked={summary.marked}
          after={summary.after}
        />
      </p>
    </Section>
  );
};
