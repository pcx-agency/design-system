import type { ReactNode } from "react";

type PropsForResizableFrame = {
  // The height of the frame as classes, side by side and below the tablet width. A group takes
  // the height of its box, so the box needs one.
  height?: string;
  // Classes from outside, such as the one that hides the panels until the window is read.
  className?: string;
  // The group of panels.
  children: ReactNode;
};

// The box an example of panels stands in: one line around it, the corner of a control, a fixed
// height and the full width of its room. The group fills it, and the handles may show their
// outline past its ends.
export const ResizableFrame = function ResizableFrame({
  height = "h-56 max-tablet:h-72",
  className = "",
  children,
}: PropsForResizableFrame) {
  return (
    <div
      className={`w-full rounded-control border border-line ${height} max-w-full ${className}`}>
      {children}
    </div>
  );
};
