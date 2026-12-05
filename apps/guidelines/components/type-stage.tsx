import type { CSSProperties, ReactNode } from "react";

type TypeStageProps = {
  // The height of the stage, as classes.
  height: string;
  // A tight specimen has its lines on its own cap height and baseline. Only large type holds that.
  // Every other specimen stands in a frame with room on each side, so small type never
  // touches a line or a point.
  isTight: boolean;
  // The text style of the specimen, as classes.
  specimen: string;
  style?: CSSProperties;
  children: ReactNode;
};

// The four points where the lines meet. The lower pair takes the highlight.
const points = [
  "top-0 left-0 text-frame-ink",
  "top-0 left-full text-frame-ink",
  "top-full left-0 text-highlight",
  "top-full left-full text-highlight",
];

// Tight: the box of the text is trimmed to the cap height and the baseline, and gets back
// the letter spacing that follows its last letter, so the lines sit on the letters.
const tight = "pr-[0.06em] [text-box:trim-both_cap_alphabetic]";

const roomy = "px-10 py-8 max-phone:px-6 max-phone:py-6";

// One specimen on dashed guides, like the figure in the opening. The lines run to the edges
// of the stage, which clips them.
export const TypeStage = function TypeStage({
  height,
  isTight,
  specimen,
  style,
  children,
}: TypeStageProps) {
  return (
    <div
      className={`@container relative flex items-center overflow-clip px-(--pad) ${height}`}>
      <div className={`guides w-fit max-w-full ${isTight ? "" : roomy}`}>
        <p
          className={`text-ink ${isTight ? tight : ""} ${specimen}`}
          style={style}>
          {children}
        </p>
        {points.map((point) => (
          <i
            key={point}
            className={`absolute -m-1.5 point bg-ground ${point}`}
            aria-hidden="true"
          />
        ))}
      </div>
    </div>
  );
};
