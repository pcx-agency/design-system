import {
  Marker,
  MarkerPhrase,
} from "@pcx.agency/design-system/components/marker";
import type { MarkerForm } from "@pcx.agency/design-system/components/marker";
import { markerMeasures as measures } from "@pcx.agency/design-system/measures/marker";
import type { ReactNode } from "react";

import { markerForms } from "./marker-data";
import { inWords } from "./opening-facts";
import { storyProjects } from "./project-story";
import { Row } from "./row";
import { Section } from "./section";

const { studio } = storyProjects;

// The sentence on what the project is, as words inside a sentence: from a small letter, and with
// no full stop, which the phrase sets after the marker.
const about = `${studio.about.charAt(0).toLowerCase()}${studio.about.slice(1, -1)}`;

// The room each form takes, from the measures, in a few words.
const roomOf: Record<MarkerForm, string> = {
  running: `Its room is ${measures.running.sides}em at each side and ${measures.running.ends}em above and below.`,
  tight: `Its room is ${measures.tight.sides}em at each side, and its line is ${measures.tight.leading} of the size of the type.`,
  square: `Its side is ${measures.square.side} times the size of the type.`,
};

// Each form in the type it is made for: a sentence, a large name, and large letters.
const specimens: Record<MarkerForm, ReactNode> = {
  running: (
    <p className="max-w-[22em] text-lead leading-marked text-pretty text-ink">
      The {studio.name} is{" "}
      <MarkerPhrase color="electric-blue" marked={about} after="." />
    </p>
  ),
  tight: (
    <p className="text-[clamp(34px,4.6vw,62px)] font-extra-bold tracking-headline text-ink">
      <Marker color="deep-tech-purple" form="tight">
        {studio.name}
      </Marker>
    </p>
  ),
  square: (
    <div className="flex gap-4 text-[clamp(72px,8vw,120px)] font-extra-bold text-ink">
      <Marker color="digital-pink" form="square">
        P
      </Marker>
      <Marker color="electric-blue" form="square">
        C
      </Marker>
      <Marker color="deep-tech-purple" form="square">
        X
      </Marker>
    </div>
  ),
};

// The forms of the Marker: one for each kind of type, then the phrase, which keeps a mark of
// punctuation beside its marker.
export const markerFormNames = [
  ...markerForms.map((form) => form.name),
  "Phrase",
];

// The forms, one row for each.
export const MarkerForms = function MarkerForms() {
  return (
    <Section
      id="forms"
      title="Forms"
      text={`${inWords(markerFormNames.length)} forms: one for each kind of type, and the phrase, which keeps a mark of punctuation beside the marker. The room of each is a share of the size of the type, so a marker grows with its words.`}>
      <ul className="dash-between">
        {markerForms.map((form) => (
          <Row
            key={form.key}
            width="full"
            name={form.name}
            description={`${form.description} ${roomOf[form.key]}`}
            code={`form="${form.key}"`}>
            {specimens[form.key]}
          </Row>
        ))}
        <Row
          width="full"
          name="Phrase"
          description={`Marked words with the text that follows them. A full stop, a comma, a colon, a semicolon, a question mark or an exclamation mark stands tight against the marker, with no space, and never starts a line of its own.`}
          code="MarkerPhrase">
          <p className="max-w-[22em] text-lead leading-marked text-pretty text-ink">
            The {studio.name} is{" "}
            <MarkerPhrase
              color="innovation-yellow"
              marked={studio.state.toLowerCase()}
              after=", and it goes live on "
            />
            <MarkerPhrase
              color="innovation-yellow"
              marked={studio.due}
              after="."
            />
          </p>
        </Row>
      </ul>
    </Section>
  );
};
