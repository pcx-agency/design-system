import { Fragment } from "react";

// The four points where the guides of a figure meet. The lower pair takes the highlight.
const points = [
  "top-0 left-0 text-frame-ink",
  "top-0 left-full text-frame-ink",
  "top-full left-0 text-highlight",
  "top-full left-full text-highlight",
];

// They stand on the corners of the nearest positioned parent, which the guides utility makes.
export const StagePoints = function StagePoints() {
  return (
    <Fragment>
      {points.map((point) => (
        <i
          key={point}
          className={`absolute -m-1.5 point bg-ground ${point}`}
          aria-hidden="true"
        />
      ))}
    </Fragment>
  );
};
