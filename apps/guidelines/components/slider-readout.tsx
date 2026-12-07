type SliderReadoutProps = {
  // What the value is, in a few words.
  name: string;
  value: string;
};

// One line above a slider: its name at the start, and its value, live, at the end. The value
// is announced politely, so a screen reader hears the number without being interrupted.
export const SliderReadout = function SliderReadout({
  name,
  value,
}: SliderReadoutProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <p className="label">{name}</p>
      <p className="text-heading text-ink tabular-nums" aria-live="polite">
        {value}
      </p>
    </div>
  );
};
