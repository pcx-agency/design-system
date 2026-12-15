import type { ReactNode } from "react";

type ChipFactProps = {
  // What the fact is, as a label.
  term: string;
  // Its value, as a `dd`.
  children: ReactNode;
};

// One fact of a chip: a label, with its value at the end of the row. Below the wide width the
// value stands under its label, in one column as wide as the chip, so a code in it keeps all its
// room. A chip is a color of the brand or a device, with a field over its name.
export const ChipFact = function ChipFact({ term, children }: ChipFactProps) {
  return (
    <div className="flex min-h-9.5 items-center justify-between gap-3 max-wide:grid max-wide:justify-normal max-wide:gap-0.5 max-wide:py-2">
      <dt className="label">{term}</dt>
      {children}
    </div>
  );
};

// The value of a fact, in words.
export const chipValue =
  "text-right text-small font-medium text-soft-ink max-wide:text-left";
