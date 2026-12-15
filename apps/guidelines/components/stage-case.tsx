import type { ReactNode } from "react";

import { CopyButton } from "./copy-button";

// The widest an example may grow on its stage, written out in full so Tailwind finds it. A small
// part, such as a spinner, keeps the piece of the tool around it narrow, so the part reads first.
const widths = {
  medium: "max-w-md",
  large: "max-w-lg",
} as const;

type StageCaseProps = {
  name: string;
  description: string;
  // A measure at the end of the head, such as a size in pixels, with the code under it.
  value?: string;
  // A few words under the measure, in the small style, that say what it measures.
  detail?: string;
  // A code to copy, at the end of the head.
  code?: string;
  // True for a code too long for the end of the head: it stands under the description.
  isCodeBelow?: boolean;
  width?: keyof typeof widths;
  // True when the example only pictures a moment, so a screen reader passes it by.
  isPicture?: boolean;
  // False for an example that draws a panel of its own, such as a menu held open: it stands on
  // the ground of the page, with the same room around it, so no card stands in a card.
  hasFrame?: boolean;
  // The example: a piece of the sample tool.
  children: ReactNode;
};

// One case of a list, as one block: first its name with the fact at the end and its sentence,
// then the example on a stage of its own under them, with room all around it. The stage is
// flat, a hairline and the ground, and the example stands in its middle. The Spinner and the
// Iconography pages build their cases from it.
export const StageCase = function StageCase({
  name,
  description,
  value,
  detail,
  code,
  isCodeBelow = false,
  width = "medium",
  isPicture = false,
  hasFrame = true,
  children,
}: StageCaseProps) {
  const hasCodeAtEnd = code !== undefined && !isCodeBelow;
  return (
    <li className="py-12 first:pt-0 last:pb-0 max-tablet:py-10">
      <div className="flex items-start justify-between gap-x-8 gap-y-3 max-narrow:flex-col">
        <div className="max-w-[36em] min-w-0">
          <h3 className="text-heading text-ink">{name}</h3>
          <p className="mt-1 text-reading text-pretty text-muted-ink">
            {description}
          </p>
          {code !== undefined && isCodeBelow ? (
            <div className="mt-3 flex">
              <CopyButton code={code} align="start" isWrapping />
            </div>
          ) : null}
        </div>
        <div className="grid shrink-0 justify-items-end gap-1 max-narrow:justify-items-start">
          {value === undefined ? null : (
            <p className="text-heading numeral text-ink">{value}</p>
          )}
          {detail === undefined ? null : (
            <p className="text-note text-muted-ink">{detail}</p>
          )}
          {hasCodeAtEnd ? (
            <div className="flex max-narrow:-ml-2">
              <CopyButton code={code} align="right" />
            </div>
          ) : null}
        </div>
      </div>
      {/* A picture is inert: it takes no focus and no press, and a screen reader passes it
          by. `aria-hidden` says the same to a browser too old to know `inert`. */}
      <div
        className={`mt-8 flex justify-center px-10 py-10 max-phone:px-5 max-phone:py-8 ${hasFrame ? "rounded-control border border-line" : ""}`}
        inert={isPicture || undefined}
        aria-hidden={isPicture || undefined}>
        <div className={`w-full min-w-0 ${widths[width]}`}>{children}</div>
      </div>
    </li>
  );
};
