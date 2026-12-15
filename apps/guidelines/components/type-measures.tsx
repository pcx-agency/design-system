import { Marker } from "@pcx.agency/design-system/components/marker";
import { typography } from "@pcx.agency/design-system/typography";
import type { ReactNode } from "react";

import { inWords } from "./opening-facts";
import { Row } from "./row";
import { Section } from "./section";

// The values beside the scale, read from the tokens, each with the kind of value it is.
const values = [
  ...typography.measures.map((value) => ({ ...value, kind: "measure" })),
  ...typography.leadings.map((value) => ({ ...value, kind: "line height" })),
  ...typography.trackings.map((value) => ({
    ...value,
    kind: "letter spacing",
  })),
];

type Value = (typeof values)[number];

// A sample of each value, set with its own utility, so the page shows what the value does. Each
// utility is written out in full, so Tailwind finds it.
const samples: Record<Value["utility"], ReactNode> = {
  "max-w-measure": (
    <p className="max-w-measure text-lead text-pretty text-ink">
      A lead says in one sentence what the page holds. Its line stops at the
      measure, so the eye finds the start of the next line with ease.
    </p>
  ),
  "max-w-measure-short": (
    <p className="max-w-measure-short text-heading text-pretty text-ink">
      A statement set large stops sooner, so it reads as one thought.
    </p>
  ),
  "leading-marked": (
    <p className="max-w-measure text-lead leading-marked text-pretty text-ink">
      The weekly summary says what changed, and{" "}
      <Marker color="electric-blue">the words the client must act on</Marker>{" "}
      stand clear of the lines around them.
    </p>
  ),
  "tracking-headline": (
    <p className="text-title font-extra-bold tracking-headline text-balance text-ink">
      Large words sit closer together
    </p>
  ),
};

// Each value with its name, what it is for, its value and its utility, over a sample of it.
export const TypeMeasures = function TypeMeasures() {
  return (
    <Section
      id="measure"
      title="Measure and spacing"
      text={`${inWords(values.length)} values beside the scale. Each grows with the size of the words it sets.`}>
      <ul className="dash-between">
        {values.map((value) => (
          <Row
            key={value.utility}
            width="full"
            name={`${value.name} ${value.kind}`}
            description={value.description}
            value={value.css}
            code={value.utility}>
            <div className="w-full">{samples[value.utility]}</div>
          </Row>
        ))}
      </ul>
    </Section>
  );
};
