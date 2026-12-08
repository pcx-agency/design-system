type SliderReadoutProps = {
  // What the value is, in a few words.
  name: string;
  value: string;
  // The widest value the slider can reach, such as "24 weeks". The value keeps its room, so
  // nothing beside it moves as the thumb moves.
  widest: string;
};

type PropsForSliderValue = Omit<SliderReadoutProps, "name"> & {
  // Where the value stands in its room: at the end beside a name, or at the start under one.
  align?: "start" | "end";
};

// The value of a slider in a room as wide as its widest value. The digits are tabular, so a
// figure never changes its width. The value is announced politely, so a screen reader hears
// the number without being interrupted.
export const SliderValue = function SliderValue({
  value,
  widest,
  align = "end",
}: PropsForSliderValue) {
  return (
    <p
      className={`grid text-heading whitespace-nowrap text-ink tabular-nums ${align === "end" ? "text-end" : "text-start"}`}>
      <span className="col-start-1 row-start-1" aria-live="polite">
        {value}
      </span>
      {/* Unseen and unread: it only holds the room of the widest value. */}
      <span className="invisible col-start-1 row-start-1" aria-hidden="true">
        {widest}
      </span>
    </p>
  );
};

// One line above a slider: its name at the start, and its value, live, at the end.
export const SliderReadout = function SliderReadout({
  name,
  value,
  widest,
}: SliderReadoutProps) {
  return (
    <div className="flex items-baseline justify-between gap-4">
      <p className="label">{name}</p>
      <SliderValue value={value} widest={widest} />
    </div>
  );
};
