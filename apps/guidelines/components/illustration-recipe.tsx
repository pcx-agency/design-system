import { IllustrationDrawing } from "@pcx.agency/design-system/illustration/drawing";

import { CodeSnippet } from "./code-snippet";
import { cup } from "./illustration-cup";
import { cupCode } from "./illustration-data";
import { Section } from "./section";

// The way to draw a new subject, in a few short steps of words, with no order of numbers,
// beside the drawing of a small subject, then the code that draws it.
const steps = [
  "Choose one subject, and the one idea it carries for its section.",
  "Build it from boxes, slabs and cylinders, on the isometric grid of the package.",
  "Keep it true to the real thing, with as few shapes as it takes to read.",
  "Paint its faces in the tones of paper, and a few of its parts in the accent.",
  "Center it on the platform, large, and keep the margin free on every side.",
  "Run the tests of the package, which hold every drawing to these rules.",
];

export const IllustrationRecipe = function IllustrationRecipe() {
  return (
    <Section
      id="draw-a-new-subject"
      title="Draw a new subject"
      text="A new subject is data: a few shapes on the grid, which a component draws.">
      <div className="grid grid-cols-[6fr_4fr] items-center gap-10 max-wide:grid-cols-1">
        <ul className="dash-between">
          {steps.map((step) => (
            <li
              key={step}
              className="flex items-start gap-4 py-4 text-sub-heading text-ink first:pt-0 last:pb-0">
              <i
                className="mt-2 point flex-none text-muted-ink"
                aria-hidden="true"
              />
              <span>{step}</span>
            </li>
          ))}
        </ul>
        <figure className="flex flex-col items-center gap-3">
          <IllustrationDrawing
            drawing={cup}
            title="A cup of coffee on its platform, drawn by the code"
          />
          <figcaption className="label">What the code draws</figcaption>
        </figure>
      </div>
      <div className="mt-12">
        <CodeSnippet
          title="cup.ts"
          label="the code of the cup"
          language="typescript"
          code={cupCode}
        />
      </div>
    </Section>
  );
};
