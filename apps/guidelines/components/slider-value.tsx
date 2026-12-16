type SliderValueProps = {
  value: string;
  // The widest value the slider can reach, such as "24 weeks". The value keeps its room, so
  // nothing beside it moves as the thumb moves.
  widest: string;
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
}: SliderValueProps) {
  return (
    <p
      className={`grid text-heading numeral whitespace-nowrap text-ink ${align === "end" ? "text-end" : "text-start"}`}>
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
