import {
  Marker,
  MarkerPhrase,
} from "@pcx-agency/design-system/components/marker";
import type { ReactNode } from "react";

import { Section } from "./section";

type FormProps = {
  // The name of the form in code: its prop, or the part that makes it.
  code: string;
  // What the form is for, in a few words.
  use: string;
  children: ReactNode;
};

// One form of the Marker, set in the type it is made for, with its name and its use beside it.
// On a narrow screen the name moves above the specimen.
const Form = function Form({ code, use, children }: FormProps) {
  return (
    <div className="grid grid-cols-[minmax(0,2fr)_200px] items-center gap-10 border-t border-dashed border-line py-10 first:border-t-0 first:pt-0 last:pb-0 max-narrow:grid-cols-1 max-narrow:gap-4">
      <div className="min-w-0 max-narrow:order-2">{children}</div>
      <div className="max-narrow:order-1">
        <p className="code text-ink">{code}</p>
        <p className="mt-1.5 text-small text-pretty text-muted-ink">{use}</p>
      </div>
    </div>
  );
};

// The Marker as a device of the type: the way the brand makes a few words stand out, in place
// of bold or italic. Each form is shown in the type it is made for, from running text to one
// letter, and the phrase that keeps its full stop beside it.
export const TypeMarker = function TypeMarker() {
  return (
    <Section
      id="marker"
      title="Marker"
      text="The way the brand makes a few words stand out: a light wash of one brand color inside a dashed line, as a reader marks a page.">
      <Form
        code='form="running"'
        use="In a sentence. It follows the words over the line breaks.">
        <p className="max-w-[30em] text-lead leading-[1.8] text-pretty text-ink">
          A page says what matters once, and{" "}
          <Marker color="electric-blue">
            marks the few words a reader should keep
          </Marker>{" "}
          when they look back at it.
        </p>
      </Form>
      <Form
        code='form="tight"'
        use="In display type. One line, a box that hugs the letters.">
        <p className="text-[clamp(34px,4.6vw,62px)] font-extra-bold tracking-[-0.05em] text-ink">
          <Marker color="deep-tech-purple" form="tight">
            Diagnosis first
          </Marker>
        </p>
      </Form>
      <Form
        code='form="square"'
        use="For one letter, as large as it needs to be.">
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
      </Form>
      <Form
        code="MarkerPhrase"
        use="The phrase: a full stop or a comma stays on the line of its Marker.">
        <p className="max-w-[30em] text-lead leading-[1.8] text-pretty text-ink">
          Every claim comes with{" "}
          <MarkerPhrase
            color="innovation-yellow"
            marked="the evidence behind it"
            after="."
          />
        </p>
      </Form>
    </Section>
  );
};
