type MeasureEdgeProps = {
  // The edge of the space the line stands on.
  side: "left" | "right";
  // The highlight marks a space that a figure measures. The frame color marks a margin.
  tone?: "highlight" | "frame";
};

const sides = { left: "left-0", right: "right-0" };

const tones = {
  highlight: "[--dash-color:var(--role-highlight)]",
  frame: "[--dash-color:var(--role-frame-ink)]",
};

// An edge of a measured space, as a dashed line from the top of the stage to the bottom.
// It stands on the edge of the nearest positioned parent, and the stage clips it.
export const MeasureEdge = function MeasureEdge({
  side,
  tone = "highlight",
}: MeasureEdgeProps) {
  return (
    <i
      className={`absolute -top-[100vh] -bottom-[100vh] w-(--line-hairline) dash-left ${sides[side]} ${tones[tone]}`}
      aria-hidden="true"
    />
  );
};
