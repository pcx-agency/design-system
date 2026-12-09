import type { ReactNode } from "react";

type ReadoutProps = {
  // A small label that says what the value is, where the value alone doesn't. The label never
  // changes, so only the value is read out.
  label?: string;
  // The room above the read-out, as classes: it stands where its example puts it.
  className?: string;
  // The value, which changes as a person uses the example beside it.
  children: ReactNode;
};

// A live read-out, under a dashed line, next to the example it reads. A screen reader says the
// value each time it changes.
export const Readout = function Readout({
  label,
  className = "",
  children,
}: ReadoutProps) {
  return (
    <div className={`dash-top pt-6 ${className}`}>
      {label === undefined ? null : <p className="mb-2 label">{label}</p>}
      <p className="text-heading text-ink" aria-live="polite">
        {children}
      </p>
    </div>
  );
};

export type ReadoutItem = {
  // What the value is. It never changes, so it is never read out again.
  label: string;
  // The value, which changes as a person uses the example.
  value: ReactNode;
  // True where the control beside the read-out says the value itself, as a slider does, so a
  // screen reader doesn't hear it twice.
  isSilent?: boolean;
};

type ReadoutsProps = {
  items: readonly ReadoutItem[];
  // The label stands over its value, or at the start of one line with the value at its end.
  // Beside is only for the wide column under an example: in the narrow column of a section a
  // long value would break the label, so a read-out there is stacked. In columns, each value
  // stands under the field it reads, in the two columns of a form with the same room between.
  layout?: "stacked" | "beside" | "columns";
  // The room above the read-out, as classes.
  className?: string;
};

// A live read-out of several values, under one dashed line: the same look as one read-out,
// once for each value. A screen reader says only the value that changes.
export const Readouts = function Readouts({
  items,
  layout = "stacked",
  className = "",
}: ReadoutsProps) {
  const isBeside = layout === "beside";
  const grid = {
    stacked: "gap-5",
    beside: "gap-3",
    columns: "grid-cols-2 gap-x-8 gap-y-5 max-narrow:grid-cols-1",
  }[layout];
  return (
    <dl className={`grid dash-top pt-6 ${grid} ${className}`}>
      {items.map((item) => (
        <div
          key={item.label}
          className={
            isBeside
              ? "flex items-baseline justify-between gap-4"
              : "grid gap-2"
          }>
          <dt
            className={isBeside ? "shrink-0 label whitespace-nowrap" : "label"}>
            {item.label}
          </dt>
          <dd
            className={
              isBeside
                ? "text-end text-heading text-ink"
                : "text-heading text-ink"
            }
            aria-live={item.isSilent ? undefined : "polite"}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
};
