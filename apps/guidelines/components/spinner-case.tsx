import type { ReactNode } from "react";

import { CopyButton } from "./copy-button";

// The widest an example may grow on its stage, written out in full so Tailwind finds it. The
// spinner is small, so the piece of the tool around it stays narrow and the spinner reads first.
const widths = {
  medium: "max-w-md",
  large: "max-w-lg",
} as const;

type SpinnerCaseProps = {
  name: string;
  description: string;
  // A measure at the end of the head, such as a size in pixels, with the code under it.
  value?: string;
  // A code to copy, at the end of the head.
  code: string;
  width?: keyof typeof widths;
  // True when the example only pictures a moment, so a screen reader passes it by.
  isPicture?: boolean;
  // The example: a piece of the sample tool that waits.
  children: ReactNode;
};

// One case of the Spinner page, as one block: first its name with the fact at the end and its
// sentence, then the example on a stage of its own under them, with room all around it. The
// stage is flat, a hairline and the ground, and the example stands in its middle.
export const SpinnerCase = function SpinnerCase({
  name,
  description,
  value,
  code,
  width = "medium",
  isPicture = false,
  children,
}: SpinnerCaseProps) {
  return (
    <li className="py-12 first:pt-0 last:pb-0 max-tablet:py-10">
      <div className="flex items-start justify-between gap-x-8 gap-y-3 max-narrow:flex-col">
        <div className="max-w-[36em] min-w-0">
          <h3 className="text-heading text-ink">{name}</h3>
          <p className="mt-1 text-body text-pretty text-muted-ink">
            {description}
          </p>
        </div>
        <div className="grid shrink-0 justify-items-end gap-1 max-narrow:justify-items-start">
          {value === undefined ? null : (
            <p className="text-heading numeral text-ink">{value}</p>
          )}
          <div className="flex max-narrow:-ml-2">
            <CopyButton code={code} align="right" />
          </div>
        </div>
      </div>
      {/* A picture is inert: it takes no focus and no press, and a screen reader passes it
          by. `aria-hidden` says the same to a browser too old to know `inert`. */}
      <div
        className="mt-8 flex justify-center rounded-control border border-line px-10 py-10 max-phone:px-5 max-phone:py-8"
        inert={isPicture || undefined}
        aria-hidden={isPicture || undefined}>
        <div className={`w-full min-w-0 ${widths[width]}`}>{children}</div>
      </div>
    </li>
  );
};
