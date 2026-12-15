import type { ReactNode } from "react";

type PropsForPartRow = {
  // The name of the part, beside it.
  name: string;
  children: ReactNode;
};

// One part of a figure that teaches its own form, with the name of the part beside it, on the
// line of its first words, and a dashed line between the parts. On a phone the name stands over
// it. The Migration note and the ChangeSet of Contributing are drawn with it.
export const PartRow = function PartRow({ name, children }: PropsForPartRow) {
  return (
    <div className="grid grid-cols-[136px_minmax(0,2fr)] items-baseline gap-x-10 border-t border-dashed border-line py-8 first:border-t-0 first:pt-0 last:pb-0 max-tablet:grid-cols-1 max-tablet:gap-y-3">
      <p className="flex items-center gap-2.5 label">
        <i className="point text-highlight" aria-hidden="true" />
        {name}
      </p>
      <div className="min-w-0">{children}</div>
    </div>
  );
};
