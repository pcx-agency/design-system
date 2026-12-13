import { Badge } from "@pcx-agency/design-system/components/badge";
import { MarkerPhrase } from "@pcx-agency/design-system/components/marker";

// The four accepted values. Read in order, `before`, `marked` and `after` give the sentence of
// each value word for word. The marked words are the promise of the value, under the highlight
// of the Positioning block: a light wash inside a thin dashed line, in one brand color.
const values = [
  {
    name: "Diagnosis first.",
    before: "We find what is actually broken, and what it costs you, ",
    marked: "before we propose any work",
    after: ".",
    color: "innovation-yellow" as const,
  },
  {
    name: "Built right.",
    before: "We build ",
    marked: "from the foundation",
    after:
      ", so your website holds up as your sales grow and you never pay twice for the same problem.",
    color: "electric-blue" as const,
  },
  {
    name: "Simplicity and meaning.",
    before: "Every page, word and line of code has ",
    marked: "a reason to be there",
    after: ", and anything without one comes out.",
    color: "deep-tech-purple" as const,
  },
  {
    name: "Evidence over opinion.",
    before: "We measure before we claim and after we deliver, and ",
    marked: "we show you the numbers",
    after: ".",
    color: "digital-pink" as const,
  },
];

const order = ["First", "Second", "Third", "Fourth"];

// Lines between the four cells: two columns, then one on a phone.
const borders = [
  "",
  "border-l max-phone:border-l-0 max-phone:border-t",
  "border-t",
  "border-t border-l max-phone:border-l-0",
];

// The values as four cells that touch the edges of the block, two to a row: the name of each
// value in big, thick type, and its sentence under it, with its promise under the highlight.
export const CoreValues = function CoreValues() {
  return (
    <section id="values" className="rule" aria-labelledby="values-title">
      <div className="px-frame-padding pt-14 pb-12 max-tablet:pt-10 max-tablet:pb-9">
        <h2 id="values-title" className="text-title text-ink">
          Values
        </h2>
        <p className="mt-3.5 max-w-[34em] text-body text-pretty text-muted-ink">
          PCX began where technology, creativity and digital innovation meet.
          These four values turn that into how we work.
        </p>
      </div>
      <ol className="grid grid-cols-2 border-t border-line max-phone:grid-cols-1">
        {values.map((value, index) => (
          <li
            key={value.name}
            className={`flex min-h-[420px] flex-col justify-between gap-14 border-line px-frame-padding pt-8 pb-10 max-tablet:min-h-[340px] max-phone:min-h-0 max-phone:gap-10 ${borders[index] ?? ""}`}>
            <div>
              <p>
                <Badge point color={value.color}>
                  {order[index]}
                </Badge>
              </p>
              <h3 className="mt-6 -ml-[0.04em] max-w-[10em] text-[clamp(34px,4.6vw,68px)] leading-[0.96] font-extra-bold tracking-[-0.05em] text-balance text-ink">
                {value.name}
              </h3>
            </div>
            <p className="max-w-[26em] text-lead leading-[1.8] text-pretty text-muted-ink [&_mark]:font-semi-bold">
              {value.before}
              {/* The phrase is a little bolder than the sentence. A short one keeps to one line
                  with its full stop, and a long one breaks, so it never runs out of a narrow
                  cell. */}
              <MarkerPhrase
                color={value.color}
                marked={value.marked}
                after={value.after}
              />
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};
