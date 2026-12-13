import { Badge } from "@pcx-agency/design-system/components/badge";
import { MarkerPhrase } from "@pcx-agency/design-system/components/marker";
import type { MarkerColor } from "@pcx-agency/design-system/components/marker";

// The six accepted design principles. Read in order, `before`, `marked` and `after` give the
// sentence of each one word for word.
const principles: {
  name: string;
  before: string;
  marked: string;
  after: string;
  color: MarkerColor;
}[] = [
  {
    name: "Minimal.",
    before: "Every element ",
    marked: "earns its place",
    after: ". There are no gradients, glows or shadows, and few cards.",
    color: "deep-tech-purple",
  },
  {
    name: "Balanced.",
    before: "Every measure is ",
    marked: "an even number or 5",
    after: ", and layouts are centered.",
    color: "electric-blue",
  },
  {
    name: "Structured.",
    before: "Grids and clear edges show how the work is made, and images ",
    marked: "touch the borders",
    after: " of their containers.",
    color: "digital-pink",
  },
  {
    name: "Strong type.",
    before: "",
    marked: "Big, thick Gilroy",
    after: " carries the page, and words in brackets mark the biggest titles.",
    color: "innovation-yellow",
  },
  {
    name: "Scalable.",
    before: "Every part works ",
    marked: "from a phone to a large screen",
    after: ", and from one page to a whole product.",
    color: "slate",
  },
  {
    name: "Brand colors only.",
    before: "The four brand colors and Slate ",
    marked: "do every job",
    after: ", errors and warnings included.",
    color: "deep-tech-purple",
  },
];

const order = ["First", "Second", "Third", "Fourth", "Fifth", "Sixth"];

// The principles as six cells that touch the edges of the block, three to a row, under the
// sentence that sums them up, set large. Each cell holds the name of a principle in big,
// thick type and its sentence, with its key words under the highlight. The lines between the
// cells are the ground of the grid, which shows through its gaps.
export const CorePrinciples = function CorePrinciples() {
  return (
    <section
      id="principles"
      className="rule"
      aria-labelledby="principles-title">
      <div className="px-frame-padding pt-14 pb-14 max-tablet:pt-10 max-tablet:pb-10">
        <h2 id="principles-title" className="text-title text-ink">
          Design principles
        </h2>
        <p className="mt-9 max-w-[18em] text-[clamp(30px,4.6vw,68px)] leading-[1.16] font-extra-bold tracking-[-0.05em] text-ink max-tablet:mt-7">
          PCX designs the way it builds:{" "}
          <MarkerPhrase
            color="deep-tech-purple"
            marked="structure first"
            after=", and nothing only for decoration."
            form="tight"
          />
        </p>
      </div>
      <ol className="grid grid-cols-3 gap-px border-t border-line bg-(color:--role-line) max-tablet:grid-cols-2 max-phone:grid-cols-1">
        {principles.map((principle, index) => (
          <li
            key={principle.name}
            className="flex min-h-[380px] flex-col justify-between gap-12 bg-(color:--role-ground) px-frame-padding pt-8 pb-10 max-roomy:px-6 max-tablet:min-h-[320px] max-tablet:px-frame-padding max-phone:min-h-0 max-phone:gap-9">
            <div>
              <p>
                <Badge
                  point
                  color={principle.color === "slate" ? "ink" : principle.color}>
                  {order[index]}
                </Badge>
              </p>
              <h3 className="mt-6 -ml-[0.04em] max-w-[8em] text-[clamp(32px,3.6vw,52px)] leading-[0.98] font-extra-bold tracking-[-0.05em] text-balance text-ink">
                {principle.name}
              </h3>
            </div>
            <p className="max-w-[24em] text-lead leading-[1.8] text-pretty text-muted-ink">
              {principle.before}
              <span className="font-semi-bold">
                <MarkerPhrase
                  color={principle.color}
                  marked={principle.marked}
                  after={principle.after}
                />
              </span>
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};
